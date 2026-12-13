import { useEffect } from 'react';
import type { PageSectionBlock } from '../types';

export function useDesktopMotion(sections: PageSectionBlock[], isVisualEditing: boolean) {
  useEffect(() => {
    if (isVisualEditing) return;

    const media = window.matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const hero = document.querySelector<HTMLElement>('.hero');
    const frame = hero?.querySelector<HTMLElement>('.hero-art-frame');
    let stop = () => {};

    function configure() {
      stop();
      if (!media.matches) return;

      const animated = new Set<Element>();
      const elements = document.querySelectorAll('main > .section h2, main > .section .service, main > .section .example, main > .section .steps li');
      const observer = new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          target.classList.add('arrive');
          animated.add(target);
        }
      });
      elements.forEach(element => observer.observe(element));

      let raf = 0;
      let x = 0;
      let y = 0;

      function applyPosition() {
        raf = 0;
        frame?.style.setProperty('--art-x', x + 'px');
        frame?.style.setProperty('--art-y', y + 'px');
      }

      function move(event: PointerEvent) {
        if (!hero || event.pointerType !== 'mouse') return;
        const bounds = hero.getBoundingClientRect();
        x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 16;
        y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 14;
        if (!raf) raf = requestAnimationFrame(applyPosition);
      }

      function reset() {
        cancelAnimationFrame(raf);
        x = y = 0;
        applyPosition();
      }

      hero?.addEventListener('pointermove', move, { passive: true });
      hero?.addEventListener('pointerleave', reset);
      window.addEventListener('blur', reset);
      stop = () => {
        observer.disconnect();
        animated.forEach(element => element.classList.remove('arrive'));
        hero?.removeEventListener('pointermove', move);
        hero?.removeEventListener('pointerleave', reset);
        window.removeEventListener('blur', reset);
        reset();
      };
    }

    configure();
    media.addEventListener('change', configure);
    return () => {
      stop();
      media.removeEventListener('change', configure);
    };
  }, [sections, isVisualEditing]);
}
