import test from "node:test";
import assert from "node:assert/strict";
import { readContactRequest } from "../src/lib/contact-request.ts";
import { checkContactRateLimit } from "../src/lib/rate-limit.ts";
import { contactErrorText, validateContactForm } from "../src/lib/contact-validation.ts";
import { es } from "../src/i18n/es.ts";
import { en } from "../src/i18n/en.ts";

const valid = { name: "Ana", email: "ana@example.com", message: "Consulta sobre una página web.", company: "", phone: "", service: "web", website: "", privacyConsent: true, privacyVersion: "2026-10-03", fillMs: 8000 };
function request(body, headers = {}) {
  return new Request("https://possible.cr/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://possible.cr", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

test("accepts a valid same-origin submission and trims fields", async () => {
  const result = await readContactRequest(request({ ...valid, name: " Ana " }));
  assert.equal(result.name, "Ana");
  assert.equal(result.message, valid.message);
  assert.equal("website" in result, false);
});

test("allows five requests and blocks the sixth within the window", () => {
  const now = 1_700_000_000_000;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    assert.equal(checkContactRateLimit(`test-${now}`, now).allowed, true);
  }
  const blocked = checkContactRateLimit(`test-${now}`, now);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfter > 0);
  assert.equal(checkContactRateLimit(`test-${now}`, now + 15 * 60 * 1000 + 1).allowed, true);
});

for (const [label, body, headers, status] of [
  ["submitted too fast", { ...valid, fillMs: 300 }, {}, 400],
  ["missing fill time", { ...valid, fillMs: undefined }, {}, 400],
  ["non-numeric fill time", { ...valid, fillMs: "9000" }, {}, 400],
  ["missing consent", { ...valid, privacyConsent: undefined }, {}, 400],
  ["refused consent", { ...valid, privacyConsent: false }, {}, 400],
  ["old privacy version", { ...valid, privacyVersion: "2026-09-27" }, {}, 400],
  ["cross-origin", valid, { origin: "https://attacker.example" }, 403],
  ["cross-site fetch", valid, { "sec-fetch-site": "cross-site" }, 403],
  ["wrong media type", valid, { "content-type": "text/plain" }, 415],
  ["malformed JSON", "{", {}, 400],
  ["null JSON", "null", {}, 400],
  ["array JSON", "[]", {}, 400],
  ["honeypot", { ...valid, website: "spam" }, {}, 400],
  ["invalid email", { ...valid, email: "invalid" }, {}, 400],
  ["oversized optional field", { ...valid, company: "a".repeat(161) }, {}, 400],
  ["header injection", { ...valid, name: "Ana\r\nInjected" }, {}, 400],
  ["oversized body without Content-Length", " ".repeat(24_001), {}, 413],
  ["oversized declared length", valid, { "content-length": "24001" }, 413],
]) {
  test(`rejects ${label}`, async () => {
    await assert.rejects(readContactRequest(request(body, headers)), (error) => error.status === status);
  });
}

test("form errors are codes, so they follow the language switch", () => {
  const errors = validateContactForm({ name: " ", email: "malo@", message: "" }, false);
  assert.deepEqual(errors, { name: "errorName", email: "errorEmailInvalid", message: "errorMessage", privacy: "errorPrivacy" });
  // Same errors, read after switching ES -> EN: the text must be English.
  const english = { ...en.contact.form, errorPrivacy: "privacy-en" };
  const spanish = { ...es.contact.form, errorPrivacy: "privacy-es" };
  assert.equal(contactErrorText(english, errors.name), en.contact.form.errorName);
  assert.equal(contactErrorText(spanish, errors.name), es.contact.form.errorName);
  assert.notEqual(en.contact.form.errorName, es.contact.form.errorName);
  assert.equal(contactErrorText(english, errors.privacy), "privacy-en");
  assert.equal(contactErrorText(english, undefined), undefined);
  assert.deepEqual(validateContactForm({ name: "Ana", email: "ana@example.com", message: "Hola" }, true), {});
});

test("large text (200 %) can wrap: no heading or paragraph is forced onto one line", async () => {
  // A one-line title (whitespace-nowrap) did not fit with the text at 200 % and the home page
  // scrolled sideways about 430 px on desktop and tablet in landscape.
  const { readdir, readFile } = await import("node:fs/promises");
  const dir = new URL("../src/components/sections/", import.meta.url);
  for (const file of await readdir(dir)) {
    if (!file.endsWith(".tsx")) continue;
    const source = await readFile(new URL(file, dir), "utf8");
    for (const match of source.matchAll(/<(h[1-6]|p)\b[^>]*className="([^"]*)"/g)) {
      assert.ok(!/whitespace-nowrap/.test(match[2]), `${file}: <${match[1]}> with whitespace-nowrap`);
    }
  }
});

test("on a phone the contact email wraps before the @, not in the middle of a word", async () => {
  // With wrap-anywhere alone it showed "contact.possible.cr@gmail.c" / "om" at 390 px.
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../src/components/sections/ContactSection.tsx", import.meta.url), "utf8");
  assert.match(source, /<wbr \/>@\{siteConfig\.email\.split\("@"\)\[1\]\}/);
});
