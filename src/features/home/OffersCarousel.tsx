'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CompactOfferCard } from '@/features/home/components/CompactOfferCard';
import type { OfferCardData } from '@/features/offers/components/OfferCard';

export function OffersCarousel({ offers }: { offers: OfferCardData[] }) {
  const viewportRef = useRef<HTMLUListElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const resumeRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pausedByUserRef = useRef(false);
  const pausedByInteractionRef = useRef(false);
  const hiddenRef = useRef(false);
  const offscreenRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const compactRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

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
      compactRef.current &&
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
      const cards = Array.from(viewport.querySelectorAll<HTMLElement>('[data-carousel-card]'));
      if (cards.length <= 1) return;
      const current = cards.findIndex(
        (card) => Math.abs(card.offsetLeft - viewport.scrollLeft) <= 4,
      );
      const next = current < 0 || current >= cards.length - 1 ? 0 : current + 1;
      viewport.scrollTo({ left: cards[next]!.offsetLeft, behavior: 'smooth' });
      setActiveIndex(next);
    }, 3000);
  }, [canAutoPlay, clearTimer]);

  const stop = useCallback(() => {
    clearTimer();
  }, [clearTimer]);

  const sync = useCallback(() => {
    if (canAutoPlay()) start();
    else stop();
  }, [canAutoPlay, start, stop]);

  const pauseTemporarily = useCallback(() => {
    pausedByInteractionRef.current = true;
    clearTimer();
    clearResume();
    resumeRef.current = setTimeout(() => {
      pausedByInteractionRef.current = false;
      resumeRef.current = null;
      sync();
    }, 6000);
  }, [clearResume, clearTimer, sync]);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compactQuery = window.matchMedia('(max-width: 1023px)');

    const updateEnvironment = () => {
      reducedMotionRef.current = motionQuery.matches;
      compactRef.current = compactQuery.matches;
      sync();
    };
    updateEnvironment();
    motionQuery.addEventListener('change', updateEnvironment);
    compactQuery.addEventListener('change', updateEnvironment);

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
      motionQuery.removeEventListener('change', updateEnvironment);
      compactQuery.removeEventListener('change', updateEnvironment);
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
      const cards = Array.from(viewport.querySelectorAll<HTMLElement>('[data-carousel-card]'));
      if (!cards.length) return;
      const closest = cards.reduce(
        (best, card, index) => {
          const distance = Math.abs(card.offsetLeft - viewport.scrollLeft);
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
    if (pausedByUserRef.current) clearResume();
    sync();
  }

  return (
    <div className="offers-carousel">
      <ul
        ref={viewportRef}
        className="offers-scroll"
        aria-label="Dernières offres"
        tabIndex={0}
        onPointerDown={pauseTemporarily}
        onTouchStart={pauseTemporarily}
        onWheel={pauseTemporarily}
        onKeyDown={pauseTemporarily}
        onMouseEnter={pauseTemporarily}
        onMouseLeave={() => {
          pausedByInteractionRef.current = false;
          clearResume();
          sync();
        }}
      >
        {offers.map((offer, index) => (
          <li key={offer.id} data-carousel-card className="offers-carousel__card">
            <CompactOfferCard {...offer} delay={Math.min(index, 6) * 50} />
          </li>
        ))}
      </ul>

      <div className="offers-carousel__controls">
        <button
          type="button"
          className="offers-carousel__toggle"
          onClick={togglePlayback}
          aria-label={isPaused ? 'Reprendre le défilement' : 'Mettre le défilement en pause'}
          aria-pressed={isPaused}
        >
          {isPaused ? 'Lecture' : 'Pause'}
        </button>
        <div className="offers-carousel__dots" aria-hidden="true">
          {offers.map((offer, index) => (
            <span
              key={offer.id}
              className={`offers-carousel__dot${index === activeIndex ? ' is-active' : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
