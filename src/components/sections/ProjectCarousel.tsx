"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/provider";
import { ProjectCard } from "./ProjectCard";
import { IconArrowLeft, IconArrowRight } from "@/components/ui/Icons";

const AUTOPLAY_SPEED = 28; // Pixels per second, independent of display refresh rate.
const RESUME_DELAY = 1400;
const DRAG_THRESHOLD = 5;
const NAVIGATION_DURATION = 450;
const COPIES = [0, 1, 2] as const;

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  moved: boolean;
}

interface TouchState {
  startX: number;
  lastX: number;
  startY: number;
  moved: boolean;
}

interface NavigationState {
  from: number;
  distance: number;
  startedAt: number;
}

export function ProjectCarousel() {
  const { t } = useLanguage();
  const items = t.projects.items;
  const count = items.length;
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef(0);
  const stepRef = useRef(0);
  const dragRef = useRef<DragState | null>(null);
  const touchRef = useRef<TouchState | null>(null);
  const navigationRef = useRef<NavigationState | null>(null);
  const hoveredRef = useRef(false);
  const keyboardFocusRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const resumeAtRef = useRef(0);
  const suppressClickUntilRef = useRef(0);
  const paintRef = useRef<() => void>(() => {});
  const startRef = useRef<() => void>(() => {});
  const pauseRef = useRef<() => void>(() => {});
  const [dragging, setDragging] = useState(false);

  const postponeAutoplay = useCallback(() => {
    resumeAtRef.current = performance.now() + RESUME_DELAY;
    // Detiene el avance automático en el punto donde va y lo reanuda después de la pausa.
    pauseRef.current();
  }, []);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const firstCard = track?.firstElementChild;
    if (!viewport || !track || !(firstCard instanceof HTMLElement) || !count) return;

    const cards = Array.from(track.children) as HTMLElement[];
    let cardWidth = 0;
    let viewportWidth = 0;
    let padding = 0;
    let inView = false;
    let previousTime = 0;
    let frame = 0;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Avance automático: mientras nadie toca el carrusel lo mueve una animación del navegador
    // (Web Animations sobre transform), que corre en el compositor y no ocupa el hilo principal.
    // Antes era un requestAnimationFrame que pintaba cada cuadro: en un teléfono lento eso
    // ocupaba casi todo el hilo principal mientras el carrusel estaba en pantalla y trababa los
    // toques. Arrastrar, las flechas y la rueda siguen con el bucle de cuadros de abajo.
    let autoplay: Animation | null = null;
    let hiddenTimer = 0;
    let wakeTimer = 0;
    let fallbackAutoplay = false;

    const translationFor = (position: number) => {
      const cycle = stepRef.current * count;
      const offset = ((position % cycle) + cycle) % cycle;
      // Identical copies on both sides make wrapping invisible in either direction.
      return -cycle - offset;
    };
    const updateHidden = (translation: number) => {
      cards.forEach((card, index) => {
        const left = index * stepRef.current + translation + padding;
        const hidden = left + cardWidth <= 0 || left >= viewportWidth;
        // Only visible copies enter keyboard navigation / the accessibility tree.
        if (card.inert !== hidden) card.inert = hidden;
        if (card.getAttribute("aria-hidden") !== String(hidden)) {
          card.setAttribute("aria-hidden", String(hidden));
        }
      });
    };
    const paint = () => {
      if (!(stepRef.current * count)) return;
      const translation = translationFor(positionRef.current);
      track.style.transform = "translate3d(" + translation + "px, 0, 0)";
      updateHidden(translation);
    };
    paintRef.current = paint;

    const autoplayPosition = (animation: Animation) =>
      (Number(animation.currentTime ?? 0) / 1000) * AUTOPLAY_SPEED;
    // Detiene el avance automático y deja la posición donde iba.
    const stopAutoplay = () => {
      fallbackAutoplay = false;
      if (!autoplay) return;
      positionRef.current = autoplayPosition(autoplay);
      autoplay.cancel();
      autoplay = null;
      window.clearInterval(hiddenTimer);
      paint();
    };
    const startAutoplay = () => {
      const cycle = stepRef.current * count;
      if (autoplay || !cycle) return true;
      if (typeof track.animate !== "function") return false;
      autoplay = track.animate(
        [
          { transform: "translate3d(" + -cycle + "px, 0, 0)" },
          { transform: "translate3d(" + -2 * cycle + "px, 0, 0)" },
        ],
        { duration: (cycle / AUTOPLAY_SPEED) * 1000, iterations: Infinity, easing: "linear" },
      );
      const offset = ((positionRef.current % cycle) + cycle) % cycle;
      autoplay.currentTime = (offset / AUTOPLAY_SPEED) * 1000;
      // Qué tarjetas se ven (para el teclado y los lectores de pantalla), cuatro veces por segundo.
      hiddenTimer = window.setInterval(() => {
        if (autoplay) updateHidden(translationFor(autoplayPosition(autoplay)));
      }, 250);
      return true;
    };

    const measure = () => {
      stopAutoplay();
      const oldStep = stepRef.current;
      cardWidth = firstCard.getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      stepRef.current = cardWidth + gap;
      viewportWidth = viewport.clientWidth;
      padding = parseFloat(getComputedStyle(viewport).paddingLeft) || 0;
      if (oldStep) positionRef.current *= stepRef.current / oldStep;
      navigationRef.current = null;
      paint();
      start();
    };
    const updateMotion = () => {
      reducedMotionRef.current = motionQuery.matches;
      stopAutoplay();
      navigationRef.current = null;
      previousTime = 0;
      start();
    };
    const updateVisibility = () => {
      previousTime = 0;
      postponeAutoplay();
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || event.ctrlKey) return;
      event.preventDefault();
      postponeAutoplay();
      navigationRef.current = null;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewportWidth : 1;
      positionRef.current += event.deltaX * unit;
      paint();
    };

    // El bucle de cuadros solo corre mientras hay un movimiento a mano (arrastre, flechas).
    // Fuera de pantalla, con la pestaña oculta o con movimiento reducido no corre nada.
    const start = () => {
      window.clearTimeout(wakeTimer);
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const tick = (time: number) => {
      frame = 0;
      // Avoid catching up with a jump after a sleeping/background tab.
      const elapsed = previousTime ? Math.min(time - previousTime, 50) : 0;
      previousTime = time;
      const navigation = navigationRef.current;
      if (navigation && !dragRef.current) {
        const progress = Math.min((time - navigation.startedAt) / NAVIGATION_DURATION, 1);
        positionRef.current = navigation.from + navigation.distance * (1 - (1 - progress) ** 3);
        if (progress === 1) navigationRef.current = null;
        paint();
      }
      const canAutoplay =
        inView && !document.hidden && !reducedMotionRef.current &&
        !hoveredRef.current && !keyboardFocusRef.current && !dragRef.current && !touchRef.current &&
        !navigationRef.current;
      if (!canAutoplay) stopAutoplay();
      else if (time >= resumeAtRef.current && !autoplay && !startAutoplay()) {
        // Navegadores sin Web Animations: avance cuadro a cuadro como antes.
        fallbackAutoplay = true;
        positionRef.current += AUTOPLAY_SPEED * elapsed / 1000;
        paint();
      }
      if (!navigationRef.current && !autoplay && stepRef.current) {
        const cycle = stepRef.current * count;
        positionRef.current = ((positionRef.current % cycle) + cycle) % cycle;
      }
      if (navigationRef.current || dragRef.current || touchRef.current || fallbackAutoplay) {
        start();
      } else {
        previousTime = 0;
        // Esperando para reanudar el avance automático: un temporizador, no un cuadro por frame.
        if (canAutoplay && !autoplay) {
          wakeTimer = window.setTimeout(start, Math.max(0, resumeAtRef.current - performance.now()) + 20);
        }
      }
    };
    startRef.current = start;
    pauseRef.current = () => {
      stopAutoplay();
      start();
    };

    measure();
    updateMotion();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(viewport);
    resizeObserver.observe(firstCard);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      previousTime = 0;
      if (!inView) stopAutoplay();
      start();
    });
    visibilityObserver.observe(viewport);
    motionQuery.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    viewport.addEventListener("wheel", onWheel, { passive: false });
    start();

    return () => {
      cancelAnimationFrame(frame);
      frame = 0;
      window.clearTimeout(wakeTimer);
      window.clearInterval(hiddenTimer);
      autoplay?.cancel();
      autoplay = null;
      startRef.current = () => {};
      pauseRef.current = () => {};
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      motionQuery.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
      viewport.removeEventListener("wheel", onWheel);
      paintRef.current = () => {};
    };
  }, [count, postponeAutoplay]);

  const move = useCallback((direction: 1 | -1) => {
    if (dragRef.current || !stepRef.current) return;
    postponeAutoplay();
    if (reducedMotionRef.current) {
      positionRef.current += direction * stepRef.current;
      paintRef.current();
    } else {
      navigationRef.current = {
        from: positionRef.current,
        distance: direction * stepRef.current,
        startedAt: performance.now(),
      };
      startRef.current();
    }
  }, [postponeAutoplay]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // Touch devices use the dedicated touch handlers below. Keeping pointer
    // dragging for mouse/stylus avoids browsers cancelling a finger swipe.
    if (event.pointerType === "touch") return;
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
    // Controls inside a card (project link, lightbox button) must keep their own
    // click. Starting a drag here would capture the pointer and retarget the
    // click to the viewport, so the control would never activate.
    if ((event.target as HTMLElement).closest("a, button, [role='button']")) return;
    navigationRef.current = null;
    suppressClickUntilRef.current = 0;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      moved: false,
    };
    // Capture the pointer from the first frame so quick swipes are not lost
    // when the finger leaves the viewport edge.
    event.currentTarget.setPointerCapture(event.pointerId);
    postponeAutoplay();
  };

  const onTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    navigationRef.current = null;
    touchRef.current = {
      startX: touch.clientX,
      lastX: touch.clientX,
      startY: touch.clientY,
      moved: false,
    };
    postponeAutoplay();
  };

  const onTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    const state = touchRef.current;
    if (!state || event.touches.length !== 1) return;
    const touch = event.touches[0];
    const dx = touch.clientX - state.startX;
    const dy = touch.clientY - state.startY;
    if (!state.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        touchRef.current = null;
        return;
      }
      state.moved = true;
      setDragging(true);
    }
    // Sin preventDefault: React escucha touchmove como pasivo (daría error en consola) y
    // touch-action: pan-y ya impide que el navegador desplace en horizontal.
    positionRef.current -= touch.clientX - state.lastX;
    state.lastX = touch.clientX;
    paintRef.current();
  };

  const onTouchEnd = () => {
    const state = touchRef.current;
    if (!state) return;
    touchRef.current = null;
    if (state.moved) suppressClickUntilRef.current = performance.now() + 350;
    setDragging(false);
    postponeAutoplay();
    if (state.moved && stepRef.current) {
      // A short intentional swipe should still reveal the next card. Using
      // direction instead of a half-card threshold makes the control feel
      // responsive on narrow screens.
      const direction = state.lastX < state.startX ? 1 : -1;
      const index = direction > 0
        ? Math.ceil(positionRef.current / stepRef.current)
        : Math.floor(positionRef.current / stepRef.current);
      const target = index * stepRef.current;
      const distance = target - positionRef.current;
      if (reducedMotionRef.current) {
        positionRef.current = target;
        paintRef.current();
      } else if (Math.abs(distance) > 1) {
        navigationRef.current = { from: positionRef.current, distance, startedAt: performance.now() };
        startRef.current();
      }
    }
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== event.pointerId) return;
    if (!state.moved) {
      const dx = Math.abs(event.clientX - state.startX);
      const dy = Math.abs(event.clientY - state.startY);
      if (dx < DRAG_THRESHOLD) return;
      if (event.pointerType !== "mouse" && dy > dx) {
        dragRef.current = null;
        postponeAutoplay();
        return;
      }
      state.moved = true;
      setDragging(true);
    }
    event.preventDefault();
    positionRef.current -= event.clientX - state.lastX;
    state.lastX = event.clientX;
    paintRef.current();
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state || state.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (state.moved) suppressClickUntilRef.current = performance.now() + 350;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(false);
    postponeAutoplay();

    // Always settle on a card after a manual swipe. This keeps the carousel
    // readable on small screens even when the finger is released mid-card.
    if (state.moved && stepRef.current) {
      const direction = state.lastX < state.startX ? 1 : -1;
      const index = direction > 0
        ? Math.ceil(positionRef.current / stepRef.current)
        : Math.floor(positionRef.current / stepRef.current);
      const target = index * stepRef.current;
      const distance = target - positionRef.current;
      if (Math.abs(distance) > 1) {
        if (reducedMotionRef.current) {
          positionRef.current = target;
          paintRef.current();
        } else {
          navigationRef.current = {
            from: positionRef.current,
            distance,
            startedAt: performance.now(),
          };
          startRef.current();
        }
      }
    }
  };

  return (
    <div
      role="region"
      aria-label={t.projects.title}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") {
          hoveredRef.current = true;
          pauseRef.current();
        }
      }}
      onPointerLeave={(event) => {
        hoveredRef.current = false;
        if (dragRef.current && !dragRef.current.moved) endDrag(event);
        postponeAutoplay();
      }}
      onFocusCapture={(event) => {
        keyboardFocusRef.current = event.target.matches(":focus-visible");
        postponeAutoplay();
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          keyboardFocusRef.current = false;
          postponeAutoplay();
        }
      }}
    >
      <div
        ref={viewportRef}
        tabIndex={0}
        aria-label={t.projects.hintDesktop}
        className="-mx-5 overflow-hidden px-5 select-none overscroll-x-contain sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10"
        style={{ touchAction: "pan-y", cursor: dragging ? "grabbing" : "grab", WebkitUserSelect: "none" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (performance.now() < suppressClickUntilRef.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            keyboardFocusRef.current = true;
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div ref={trackRef} className="flex gap-4 will-change-transform">
          {COPIES.flatMap((copy) => items.map((project) => (
            <div
              key={copy + "-" + project.id}
              aria-hidden={copy !== 1}
              inert={copy !== 1}
              className="w-[88%] min-w-0 shrink-0 sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]"
            >
              <ProjectCard projectId={project.id} />
            </div>
          )))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <p className="text-xs text-faint sm:hidden">{t.projects.hintMobile}</p>
        <p className="hidden text-xs text-faint sm:block">{t.projects.hintDesktop}</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={t.projects.prevAria}
            className="tap-area grid size-10 place-items-center rounded-full bg-white/5 text-white ring-1 ring-inset ring-white/10 transition-colors hover:bg-white/10"
          >
            <IconArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={t.projects.nextAria}
            className="tap-area grid size-10 place-items-center rounded-full bg-white/5 text-white ring-1 ring-inset ring-white/10 transition-colors hover:bg-white/10"
          >
            <IconArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
