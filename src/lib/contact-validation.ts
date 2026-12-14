// Validación del formulario de contacto en el navegador.
// Devuelve códigos y no textos: el texto se busca al mostrarlo, así el error cambia de idioma
// junto con el resto de la página (antes quedaba en el idioma en que se envió).

export type ContactErrorCode =
  | "errorName"
  | "errorEmailEmpty"
  | "errorEmailInvalid"
  | "errorMessage"
  | "errorPrivacy";

export type ContactFieldErrors = Partial<Record<"name" | "email" | "message" | "privacy", ContactErrorCode>>;

export interface ContactErrorTexts {
  errorName: string;
  errorEmailEmpty: string;
  errorEmailInvalid: string;
  errorMessage: string;
  errorPrivacy: string;
}

export function validateContactForm(
  form: { name: string; email: string; message: string },
  consent: boolean,
): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  if (!form.name.trim()) errors.name = "errorName";
  if (!form.email.trim()) errors.email = "errorEmailEmpty";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "errorEmailInvalid";
  if (!form.message.trim()) errors.message = "errorMessage";
  if (!consent) errors.privacy = "errorPrivacy";
  return errors;
}

export function contactErrorText(texts: ContactErrorTexts, code: ContactErrorCode | undefined): string | undefined {
  return code ? texts[code] : undefined;
}
