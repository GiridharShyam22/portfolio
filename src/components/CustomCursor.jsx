import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: -200, y: -200 });
  const ring = useRef({ x: -200, y: -200 });
  const rafRef = useRef(null);
  const isHovering = useRef(false);

  useEffect(() => {
    /* Skip on touch-only devices */
    if (window.matchMedia('(pointer: coarse)').matches) return;

    /* Hide default cursor globally */
    const styleEl = document.createElement('style');
    styleEl.textContent = '*, *::before, *::after { cursor: none !important; }';
    document.head.appendChild(styleEl);

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        const half = (parseFloat(dotRef.current.style.width) || 10) / 2;
        dotRef.current.style.transform = `translate3d(${e.clientX - half}px, ${e.clientY - half}px, 0)`;
      }
    };

    const loop = () => {
      const LERP = 0.36;
      ring.current.x += (mouse.current.x - ring.current.x) * LERP;
      ring.current.y += (mouse.current.y - ring.current.y) * LERP;

      if (ringRef.current) {
        const half = (parseFloat(ringRef.current.style.width) || 38) / 2;
        ringRef.current.style.transform = `translate3d(${ring.current.x - half}px, ${ring.current.y - half}px, 0)`;
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    const setHover = () => {
      if (isHovering.current) return;
      isHovering.current = true;
      if (dotRef.current) {
        dotRef.current.style.width = '14px';
        dotRef.current.style.height = '14px';
      }
      if (ringRef.current) {
        ringRef.current.style.width = '52px';
        ringRef.current.style.height = '52px';
        ringRef.current.style.borderWidth = '2px';
        ringRef.current.style.background = 'rgba(255, 255, 255, 0.14)';
      }
    };

    const clearHover = () => {
      if (!isHovering.current) return;
      isHovering.current = false;
      if (dotRef.current) {
        dotRef.current.style.width = '10px';
        dotRef.current.style.height = '10px';
      }
      if (ringRef.current) {
        ringRef.current.style.width = '38px';
        ringRef.current.style.height = '38px';
        ringRef.current.style.borderWidth = '1.5px';
        ringRef.current.style.background = 'transparent';
      }
    };

    const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label, [tabindex]';

    const onMouseOver = (e) => {
      if (e.target.closest(INTERACTIVE)) setHover();
    };
    const onMouseOut = (e) => {
      if (e.target.closest(INTERACTIVE)) clearHover();
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseout', onMouseOut, { passive: true });

    return () => {
      document.head.removeChild(styleEl);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      {/* Inner dot — difference blend keeps it dark on light areas and light on dark areas */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '10px',
          height: '10px',
          borderRadius: '50%',
          background: '#FFFFFF',
          mixBlendMode: 'difference',
          pointerEvents: 'none',
          zIndex: 999999,
          willChange: 'transform',
          transition: 'width 0.16s ease, height 0.16s ease',
          transform: 'translate3d(-200px, -200px, 0)',
        }}
      />
      {/* Outer ring — follows smoothly with high contrast on every background */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '38px',
          height: '38px',
          borderRadius: '50%',
          border: '1.5px solid #FFFFFF',
          background: 'transparent',
          mixBlendMode: 'difference',
          pointerEvents: 'none',
          zIndex: 999998,
          willChange: 'transform',
          transition: 'width 0.2s ease, height 0.2s ease, border-width 0.2s ease, background 0.2s ease',
          transform: 'translate3d(-200px, -200px, 0)',
        }}
      />
    </>
  );
}
