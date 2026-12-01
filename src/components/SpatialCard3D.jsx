import React, { useRef, useEffect } from 'react';

const SpatialCard3D = ({
  children,
  className = '',
  maxTilt = 7,
  style = {},
  onClick,
}) => {
  const cardRef = useRef(null);
  const animRef = useRef({
    rx: 0,
    ry: 0,
    targetRx: 0,
    targetRy: 0,
    rafId: null,
  });

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return undefined;

    const state = animRef.current;

    const tick = () => {
      state.rx += (state.targetRx - state.rx) * 0.14;
      state.ry += (state.targetRy - state.ry) * 0.14;

      el.style.transform = `perspective(1200px) rotateX(${state.rx.toFixed(2)}deg) rotateY(${state.ry.toFixed(2)}deg)`;

      if (
        Math.abs(state.targetRx - state.rx) > 0.02 ||
        Math.abs(state.targetRy - state.ry) > 0.02
      ) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.rafId = null;
      }
    };

    const startAnim = () => {
      if (!state.rafId) {
        state.rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);

      const nx = (x / rect.width - 0.5) * 2;
      const ny = (y / rect.height - 0.5) * 2;

      state.targetRx = -ny * maxTilt;
      state.targetRy = nx * maxTilt;
      startAnim();
    };

    const onLeave = () => {
      state.targetRx = 0;
      state.targetRy = 0;
      startAnim();
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (state.rafId) cancelAnimationFrame(state.rafId);
    };
  }, [maxTilt]);

  return (
    <div
      ref={cardRef}
      className={`apple-glass spatial-card-3d ${className}`}
      style={style}
      onClick={onClick}
    >
      <div className="spatial-card-spotlight" />
      {children}
    </div>
  );
};

export default SpatialCard3D;
