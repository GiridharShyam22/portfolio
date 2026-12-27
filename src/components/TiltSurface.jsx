import { useRef, useState, useEffect } from 'react';

/**
 * TiltSurface — reusable 3D pointer-reactive surface.
 * - Subtle perspective tilt, lift, and specular highlight following the cursor.
 * - Automatically disables tilt on touch devices and when prefers-reduced-motion is enabled.
 */
export default function TiltSurface({
  children,
  className = '',
  style = {},
  maxTilt = 7,
  lift = 4,
  onClick,
  role,
  tabIndex,
  ariaLabel,
  onKeyDown,
}) {
  const ref = useRef(null);
  const shineRef = useRef(null);
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setCanTilt(hoverQuery.matches && !motionQuery.matches);
    update();
    hoverQuery.addEventListener?.('change', update);
    motionQuery.addEventListener?.('change', update);
    return () => {
      hoverQuery.removeEventListener?.('change', update);
      motionQuery.removeEventListener?.('change', update);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!canTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;

    ref.current.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-${lift}px)`;
    if (shineRef.current) {
      shineRef.current.style.opacity = '1';
      shineRef.current.style.background = `radial-gradient(circle 280px at ${px * 100}% ${py * 100}%, rgba(238, 241, 247, 0.09), transparent 72%)`;
    }
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    if (shineRef.current) {
      shineRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      onKeyDown={onKeyDown}
      className={`relative overflow-hidden transition-[transform,border-color,box-shadow] duration-200 ease-out will-change-transform ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      <div
        ref={shineRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{ opacity: 0, borderRadius: 'inherit' }}
      />
      <div className="relative z-20 h-full">{children}</div>
    </div>
  );
}
