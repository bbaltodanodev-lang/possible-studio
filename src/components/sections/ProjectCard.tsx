"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/i18n/provider";
import { projects } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";
import { IconExternalLink, IconSearch, IconClose } from "@/components/ui/Icons";

export function ProjectCard({ projectId }: { projectId: string }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  useEffect(() => {
    if (!isLightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setIsLightboxOpen(false); };
    window.addEventListener("keydown", close);
    return () => { window.removeEventListener("keydown", close); document.body.style.overflow = previousOverflow; };
  }, [isLightboxOpen]);

  const project = projects.find((p) => p.id === projectId);
  const item = t.projects.items.find((i) => i.id === projectId);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <article
      ref={ref}
      onMouseMove={handleMouseMove}
      className="group project-card relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-card shadow-soft transition-shadow duration-500 ease-out hover:shadow-[0_0_28px_rgba(138,0,255,0.32),0_0_55px_rgba(239,10,185,0.16)]"
    >
      {/* Glow border — solo visible en hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] rounded-[1.5rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-[possible-border-spin_4s_ease-in-out_infinite]"
        style={{
          padding: "1.5px",
          background:
            "linear-gradient(135deg, #F5C64F, #4937CE, #C44577, #C44577, #E46D33, #F5C64F)",
          backgroundSize: "300% 300%",
          // La animación del borde solo corre en hover (ver className): oculto no repinta.
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          maskComposite: "exclude",
          boxShadow:
            "0 0 20px rgba(22,139,255,0.4), 0 0 40px rgba(239,10,185,0.3), 0 0 60px rgba(138,0,255,0.2)",
        }}
      />

      {/* Spotlight cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(380px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgb(138 0 255 / 0.12), transparent 65%)",
        }}
      />

      {project ? (
        <div onPointerDown={(event) => event.stopPropagation()} onPointerUp={(event) => event.stopPropagation()} onClick={(event) => { event.stopPropagation(); if (project.image) setIsLightboxOpen(true); }} className="relative z-[2] aspect-[16/10] cursor-zoom-in overflow-hidden border-b border-white/[0.06]">
          <div
            className={`relative h-full transition-transform duration-500 ease-out ${
              project.imageFit === "contain"
                ? "scale-[0.96] group-hover:scale-100"
                : "scale-100 group-hover:scale-[1.025]"
            }`}
          >
            <ProjectVisual project={project} altText={item?.name} />
            {project.image && <button type="button" aria-label="Ampliar imagen" onPointerDown={(event) => event.stopPropagation()} onPointerUp={(event) => event.stopPropagation()} onClick={(event) => { event.preventDefault(); event.stopPropagation(); setIsLightboxOpen(true); }} className="absolute right-3 top-3 z-20 grid size-10 place-items-center pointer-coarse:size-11 rounded-full bg-black/75 text-white shadow-lg backdrop-blur-sm transition-all hover:scale-110 hover:bg-brand-gradient"><IconSearch className="size-5" /></button>}
          </div>
        </div>
      ) : null}
      <div className="relative z-[2] flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-300">
          {item?.category ?? ""}
        </p>
        <h3 className="mt-2 text-lg font-bold tracking-tight text-strong transition-colors duration-300 group-hover:text-white">
          {item?.name ?? project?.name ?? ""}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-body">{item?.description ?? ""}</p>
        {project?.technologies && project.technologies.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-body ring-1 ring-inset ring-white/10 transition-colors duration-200 group-hover:ring-brand-400/30"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}
        {project?.url ? (
          <div className="mt-5">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-area inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 transition-colors hover:text-brand-200"
            >
              <span>{t.projects.viewProject}</span>
              <IconExternalLink className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
        ) : null}
      </div>
      {/* La X cierra en el clic (no al apoyar el dedo): si cerrara antes, el clic del mismo toque
          caía en lo que queda detrás (el botón del menú) y lo abría. Los toques dentro de la imagen
          ampliada no llegan al carrusel de atrás. */}
      {isLightboxOpen && project?.image && typeof document !== "undefined" && createPortal(<div role="dialog" aria-modal="true" aria-label={item?.name} className="fixed inset-0 z-[9999] grid touch-none place-items-center bg-black/90 p-4 backdrop-blur-sm" onPointerDown={(event) => event.stopPropagation()} onTouchStart={(event) => event.stopPropagation()} onClick={() => setIsLightboxOpen(false)}><button type="button" aria-label="Cerrar imagen" onPointerDown={(event) => { event.preventDefault(); event.stopPropagation(); }} onClick={(event) => { event.preventDefault(); event.stopPropagation(); setIsLightboxOpen(false); }} className="absolute right-[calc(1.25rem+env(safe-area-inset-right))] top-[calc(1.25rem+env(safe-area-inset-top))] z-20 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-brand-gradient"><IconClose className="size-5" /></button><img src={project.image} alt={item?.name ?? project.name} className="max-h-[90dvh] max-w-[95vw] object-contain" onClick={(event) => event.stopPropagation()} /></div>, document.body)}
    </article>
  );
}
