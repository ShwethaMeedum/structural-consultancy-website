import React, { useRef, useEffect } from 'react';
import '../styles/project-cta.css';

export default function ProjectCTA() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    function handleMove(e) {
      const rect = root.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      root.querySelectorAll('[data-speed]').forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-speed')) || 0;
        const tx = x * speed * 40; // px
        const ty = y * speed * 24;
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0) translateZ(0)`;
      });
    }

    function handleLeave() {
      root.querySelectorAll('[data-speed]').forEach((el) => {
        el.style.transform = '';
      });
    }

    root.addEventListener('mousemove', handleMove);
    root.addEventListener('mouseleave', handleLeave);

    return () => {
      root.removeEventListener('mousemove', handleMove);
      root.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div className="project-cta-root" ref={rootRef}>
      <div className="cta-graphics" aria-hidden>
        <svg className="cta-bg" viewBox="0 0 1200 360" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="cta-grad" x1="0" x2="1">
              <stop offset="0%" stopColor="var(--c-60)" />
              <stop offset="60%" stopColor="color-mix(in srgb, var(--c-60) 70%, var(--c-30) 30%)" />
              <stop offset="100%" stopColor="var(--c-30)" />
            </linearGradient>
            <filter id="soft-blur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="12" />
            </filter>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-grad)" />
          <g className="cta-shapes">
            <circle cx="120" cy="80" r="64" fill="var(--c-60)" opacity="0.6" data-speed="0.6" />
            <circle cx="1040" cy="60" r="90" fill="var(--c-30)" opacity="0.08" filter="url(#soft-blur)" data-speed="0.2" />
            <rect x="520" y="160" rx="12" ry="12" width="260" height="90" fill="color-mix(in srgb, var(--c-60) 80%, black 10%)" opacity="0.85" data-speed="0.4" />
          </g>
        </svg>

        <div className="cta-islands">
          <div className="island large" data-speed="1.2">
            <svg viewBox="0 0 160 120" className="island-wire"><rect x="6" y="12" width="148" height="96" rx="10" fill="#08263a"/></svg>
          </div>
          <div className="island small" data-speed="0.8">
            <svg viewBox="0 0 80 60" className="island-wire"><rect x="4" y="6" width="72" height="48" rx="8" fill="#0b3b57"/></svg>
          </div>
        </div>
      </div>

      <div className="cta-foreground">
        <div className="cta-card">
          <div className="cta-text">
            <h3 className="cta-title">Ready to start your next project?</h3>
            <p className="cta-sub">We design structural systems that are buildable, beautiful, and optimised for your budget and timeline.</p>
          </div>
          <div className="cta-actions">
            <a href="/contact" className="btn-primary btn-lg">Get a Concept Plan</a>
            <a href="/projects" className="btn-outline">View Projects</a>
          </div>
        </div>
      </div>
    </div>
  );
}
