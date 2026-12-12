import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const follower = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = follower.current;
    if (!element) return;

    const media = window.matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let detach = () => {};

    function configure() {
      detach();
      element!.classList.remove('visible', 'interactive');
      if (!media.matches) return;

      let x = 0;
      let y = 0;
      let targetX = 0;
      let targetY = 0;
      let frame = 0;
      let visible = false;

      function animate() {
        x += (targetX - x) * 0.24;
        y += (targetY - y) * 0.24;
        element!.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.1
          ? requestAnimationFrame(animate) : 0;
      }

      function move(event: PointerEvent) {
        if (event.pointerType !== 'mouse') {
          hide();
          return;
        }
        targetX = event.clientX;
        targetY = event.clientY;
        if (!visible) {
          x = targetX;
          y = targetY;
          element!.style.transform = `translate3d(${x}px, ${y}px, 0)`;
          element!.classList.add('visible');
          visible = true;
        }
        const interactive = event.target instanceof Element && event.target.closest('a, button, summary, input, select, textarea, [role="button"], [role="tab"]');
        element!.classList.toggle('interactive', Boolean(interactive));
        if (!frame) frame = requestAnimationFrame(animate);
      }

      function hide() {
        visible = false;
        element!.classList.remove('visible');
        cancelAnimationFrame(frame);
        frame = 0;
      }

      document.addEventListener('pointermove', move, { passive: true });
      document.documentElement.addEventListener('pointerleave', hide);
      window.addEventListener('blur', hide);
      document.addEventListener('visibilitychange', hide);
      document.addEventListener('keydown', hide);
      detach = () => {
        hide();
        document.removeEventListener('pointermove', move);
        document.documentElement.removeEventListener('pointerleave', hide);
        window.removeEventListener('blur', hide);
        document.removeEventListener('visibilitychange', hide);
        document.removeEventListener('keydown', hide);
      };
    }

    configure();
    media.addEventListener('change', configure);
    return () => {
      detach();
      media.removeEventListener('change', configure);
    };
  }, []);

  return <div className="cursor-follower" ref={follower} aria-hidden="true"><span /></div>;
}
