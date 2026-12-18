'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { OfferCard, type OfferCardData } from '@/features/offers/components/OfferCard';

function cardLeft(viewport: HTMLElement, card: HTMLElement) {
  return (
    card.getBoundingClientRect().left - viewport.getBoundingClientRect().left + viewport.scrollLeft
  );
}

export function OffersCarousel({ offers }: { offers: OfferCardData[] }) {
  const viewportRef = useRef<HTMLUListElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const resumeRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pausedByInteractionRef = useRef(false);
  const pausedByUserRef = useRef(false);
  const hiddenRef = useRef(false);
  const offscreenRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const clearResume = useCallback(() => {
    if (resumeRef.current) {
      clearTimeout(resumeRef.current);
      resumeRef.current = null;
    }
  }, []);

  const canAutoPlay = useCallback(
    () =>
      !pausedByUserRef.current &&
      !pausedByInteractionRef.current &&
      !hiddenRef.current &&
      !offscreenRef.current &&
      !reducedMotionRef.current,
    [],
  );

  const start = useCallback(() => {
    clearTimer();
    if (!canAutoPlay()) return;
    timerRef.current = setInterval(() => {
      const viewport = viewportRef.current;
      if (!viewport) return;
      const cards = Array.from(viewport.children) as HTMLElement[];
      if (cards.length <= 1) return;
      const current = cards.findIndex(
        (card) => Math.abs(cardLeft(viewport, card) - viewport.scrollLeft) <= 6,
      );
      const next = current < 0 || current >= cards.length - 1 ? 0 : current + 1;
      viewport.scrollTo({
        left: cardLeft(viewport, cards[next]!),
        behavior: reducedMotionRef.current ? 'auto' : 'smooth',
      });
      setActiveIndex(next);
    }, 4000);
  }, [canAutoPlay, clearTimer]);

  const stop = useCallback(() => {
    clearTimer();
  }, [clearTimer]);

  const sync = useCallback(() => {
    if (canAutoPlay()) start();
    else stop();
  }, [canAutoPlay, start, stop]);

  const scheduleResume = useCallback(() => {
    clearResume();
    resumeRef.current = setTimeout(() => {
      pausedByInteractionRef.current = false;
      resumeRef.current = null;
      sync();
    }, 6000);
  }, [clearResume, sync]);

  const pauseFromInteraction = useCallback(() => {
    pausedByInteractionRef.current = true;
    clearTimer();
    scheduleResume();
  }, [clearTimer, scheduleResume]);

  const pauseFromHover = useCallback(() => {
    pausedByInteractionRef.current = true;
    clearTimer();
    clearResume();
  }, [clearResume, clearTimer]);

  const resumeAfterHover = useCallback(() => {
    if (!pausedByInteractionRef.current) return;
    scheduleResume();
  }, [scheduleResume]);

  const scrollToIndex = useCallback((index: number) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const cards = Array.from(viewport.children) as HTMLElement[];
    if (!cards.length) return;
    const clamped = Math.max(0, Math.min(index, cards.length - 1));
    viewport.scrollTo({
      left: cardLeft(viewport, cards[clamped]!),
      behavior: reducedMotionRef.current ? 'auto' : 'smooth',
    });
    setActiveIndex(clamped);
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateMotion = () => {
      reducedMotionRef.current = motionQuery.matches;
      sync();
    };
    updateMotion();
    motionQuery.addEventListener('change', updateMotion);

    const onVisibility = () => {
      hiddenRef.current = document.visibilityState === 'hidden';
      sync();
    };
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);

    const viewport = viewportRef.current;
    const observer = viewport
      ? new IntersectionObserver(
          ([entry]) => {
            offscreenRef.current = !entry?.isIntersecting;
            sync();
          },
          { threshold: 0.2 },
        )
      : null;
    if (viewport && observer) observer.observe(viewport);

    return () => {
      motionQuery.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', onVisibility);
      observer?.disconnect();
      clearTimer();
      clearResume();
    };
  }, [clearResume, clearTimer, sync]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateActive = () => {
      const cards = Array.from(viewport.children) as HTMLElement[];
      if (!cards.length) return;
      const closest = cards.reduce(
        (best, card, index) => {
          const distance = Math.abs(cardLeft(viewport, card) - viewport.scrollLeft);
          return distance < best.distance ? { index, distance } : best;
        },
        { index: 0, distance: Number.POSITIVE_INFINITY },
      );
      setActiveIndex(closest.index);
    };

    viewport.addEventListener('scroll', updateActive, { passive: true });
    return () => viewport.removeEventListener('scroll', updateActive);
  }, []);

  function togglePlayback() {
    pausedByUserRef.current = !pausedByUserRef.current;
    setIsPaused(pausedByUserRef.current);
    if (pausedByUserRef.current) {
      clearTimer();
      clearResume();
    } else {
      pausedByInteractionRef.current = false;
    }
    sync();
  }

  function go(step: number) {
    pauseFromInteraction();
    const total = offers.length;
    if (total <= 0) return;
    const next = (activeIndex + step + total) % total;
    scrollToIndex(next);
  }

  return (
    <div
      className="offers-carousel"
      role="region"
      aria-label="Dernières offres"
      onMouseEnter={pauseFromHover}
      onMouseLeave={resumeAfterHover}
    >
      <div className="offers-carousel__viewport-wrap">
        <button
          type="button"
          className="offers-carousel__nav offers-carousel__nav--prev"
          aria-label="Offre précédente"
          onClick={() => go(-1)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <ul
          ref={viewportRef}
          className="offers-scroll"
          tabIndex={0}
          onPointerDown={pauseFromInteraction}
          onTouchStart={pauseFromInteraction}
          onWheel={pauseFromInteraction}
          onKeyDown={pauseFromInteraction}
        >
          {offers.map((offer, index) => (
            <li key={offer.id} className="offers-carousel__card">
              <OfferCard {...offer} delay={Math.min(index, 6) * 50} />
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="offers-carousel__nav offers-carousel__nav--next"
          aria-label="Offre suivante"
          onClick={() => go(1)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className="offers-carousel__controls">
        <button
          type="button"
          className="offers-carousel__toggle"
          onClick={togglePlayback}
          aria-label={isPaused ? 'Lancer le défilement automatique' : 'Mettre en pause le défilement automatique'}
          aria-pressed={isPaused}
        >
          {isPaused ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5l11 7-11 7V5Z" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="7" y="5" width="3" height="14" rx="1" />
              <rect x="14" y="5" width="3" height="14" rx="1" />
            </svg>
          )}
          <span>{isPaused ? 'Lecture' : 'Pause'}</span>
        </button>

        <div className="offers-carousel__dots" aria-label="Position dans le carrousel">
          {offers.map((offer, index) => (
            <button
              key={offer.id}
              type="button"
              className={`offers-carousel__dot${index === activeIndex ? ' is-active' : ''}`}
              aria-label={`Aller à l’offre ${index + 1}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => {
                pauseFromInteraction();
                scrollToIndex(index);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
