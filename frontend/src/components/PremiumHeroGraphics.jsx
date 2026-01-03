import React from 'react';
import './premium-graphics.css';

// PremiumHeroGraphics
// A self-contained, reusable hero/background graphic component
// - White / deep-blue palette
// - Elegant gradients, soft shadows, abstract blueprint grid
// - Glowing lines and wireframe accents
// - Subtle motion for a high-end modern feel

export default function PremiumHeroGraphics({ className = '', style = {} }) {
  return (
    <div className={`premium-graphics-root ${className}`} style={style} aria-hidden>
      {/* Backdrop gradient */}
      <svg className="pg-backdrop" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="pg-grad-a" x1="0" x2="1">
            <stop offset="0%" stopColor="#0b2b4a" stopOpacity="1" />
            <stop offset="60%" stopColor="#082344" stopOpacity="1" />
            <stop offset="100%" stopColor="#0c3a6b" stopOpacity="1" />
          </linearGradient>
          <radialGradient id="pg-glow" cx="50%" cy="30%">
            <stop offset="0%" stopColor="#3db4ff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>

          {/* blueprint grid pattern */}
          <pattern id="pg-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0 L0 0 0 40" fill="none" stroke="#ffffff08" strokeWidth="1" />
            <path d="M20 0 L20 40" stroke="#ffffff05" strokeWidth="1" />
            <path d="M0 20 L40 20" stroke="#ffffff03" strokeWidth="1" />
          </pattern>

          {/* subtle filter for glow */}
          <filter id="pg-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* glowing stroke filter */}
          <filter id="pg-glowline" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="3" result="g" />
            <feMerge>
              <feMergeNode in="g" />
              <feMergeNode in="g" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="100%" height="100%" fill="url(#pg-grad-a)" />
        <rect width="100%" height="100%" fill="url(#pg-glow)" />

        {/* blueprint overlay */}
        <rect width="100%" height="100%" fill="url(#pg-grid)" opacity="0.12" />

        {/* large soft 3D block shapes */}
        <g className="pg-blocks" filter="url(#pg-blur)">
          <path className="pg-block pg-block-1" d="M1100 420 L1400 320 L1280 140 L980 240 Z" fill="#0f3b63" opacity="0.9" />
          <path className="pg-block pg-block-2" d="M300 480 L560 380 L480 200 L220 300 Z" fill="#123a5a" opacity="0.9" />
        </g>

        {/* wireframe / glowing engineering lines - animated */}
        <g className="pg-wires" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" transform="translate(0,0)">
          <path className="glowline l1" d="M200 120 C360 80 540 60 760 120" stroke="#42d4ff" opacity="0.95" filter="url(#pg-glowline)" />
          <path className="glowline l2" d="M400 420 C600 370 800 360 1040 420" stroke="#7dd3fc" opacity="0.7" filter="url(#pg-glowline)" />
          <path className="glowline l3" d="M100 320 L320 300 L520 340 L720 320" stroke="#7cc3ff" opacity="0.5" filter="url(#pg-glowline)" />
        </g>

        {/* grid of 3D wireframe boxes - digital wireframe elements */}
        <g className="pg-wireframes" stroke="#9bd7ff66" strokeWidth="1.2" fill="none">
          {/* a few illustrated wireframe boxes */}
          <g className="wf wf-a" transform="translate(980 60)">
            <rect x="0" y="0" width="140" height="80" rx="6" fill="#0b2b4a" opacity="0.06" />
            <path d="M0 0 L24 -18 L164 -18 L140 0" transform="translate(0,0)" stroke="#9bd7ff55" />
            <line x1="0" y1="0" x2="0" y2="80" stroke="#9bd7ff55" />
          </g>
          <g className="wf wf-b" transform="translate(260 120)">
            <rect x="0" y="0" width="110" height="66" rx="5" fill="#082344" opacity="0.04" />
            <path d="M0 0 L18 -12 L128 -12 L110 0" stroke="#9bd7ff40" />
          </g>
        </g>
      </svg>

      {/* Foreground floating card with shadow and blueprint accents */}
      <div className="pg-foreground">
        <div className="pg-card">
          <div className="pg-card-left">
            <div className="pg-card-title">Structural & Architectural Consultancy</div>
            <div className="pg-card-sub">Precision engineering • Elegant design • Modern delivery</div>
          </div>
          <div className="pg-card-wire">
            <svg viewBox="0 0 180 80" className="mini-wire">
              <polyline points="8,72 40,30 86,40 130,22 172,46" stroke="#66d7ff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
