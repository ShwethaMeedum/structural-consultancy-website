import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import '../styles/value-props.css';

const ITEMS = [
  {
    icon: '🏗️',
    title: 'Structural Design',
    desc: 'Safe, economical, and code-compliant design for steel, concrete, and composite structures.',
    href: '/services/structural',
  },
  {
    icon: '🏛️',
    title: 'Architectural Design',
    desc: 'Functional aesthetics with sustainable materials and efficient spatial planning.',
    href: '/services/architectural',
  },
  {
    icon: '📐',
    title: 'Consultancy & QA',
    desc: 'Peer reviews, value engineering, and on-site guidance to mitigate risk.',
    href: '/services/consultancy',
  },
];

export default function ValueProps() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    function onMove(e) {
      const rect = root.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      root.querySelectorAll('[data-speed]').forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-speed')) || 0;
        const tx = x * speed * 18;
        const ty = y * speed * 12;
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      });
    }

    function onLeave() {
      root.querySelectorAll('[data-speed]').forEach((el) => (el.style.transform = ''));
    }

    root.addEventListener('mousemove', onMove);
    root.addEventListener('mouseleave', onLeave);
    return () => {
      root.removeEventListener('mousemove', onMove);
      root.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <section className="value-props-root" ref={rootRef}>
      <div className="vp-graphics" aria-hidden>
        <svg viewBox="0 0 1200 320" preserveAspectRatio="xMidYMid slice" className="vp-svg">
          <defs>
            <linearGradient id="vpGrad" x1="0" x2="1">
              <stop offset="0%" stopColor="var(--c-60)" stopOpacity="0.06" />
              <stop offset="100%" stopColor="var(--c-30)" stopOpacity="0.06" />
            </linearGradient>
            <filter id="vBlur"><feGaussianBlur stdDeviation="18" /></filter>
          </defs>
          <g>
            <circle cx="90" cy="70" r="68" fill="var(--c-60)" opacity="0.15" data-speed="0.6" />
            <circle cx="1120" cy="40" r="86" fill="var(--c-30)" opacity="0.08" filter="url(#vBlur)" data-speed="0.3" />
            <path d="M40 220 C240 160 420 130 600 160 S1000 260 1160 200" stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="none" data-speed="0.4" />
          </g>
        </svg>
      </div>

      <div className="value-props-inner">
        {ITEMS.map((item, i) => (
          <motion.article
            key={item.title}
            className="vp-card"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.08, duration: 0.48 }}
          >
            {item.href ? (
              <Link to={item.href} className="vp-card-link">
                <div className="vp-left">
                  <div className="vp-icon" data-speed={0.9 - i * 0.2}>
                    {item.icon}
                  </div>
                </div>

                <div className="vp-body">
                  <h3 className="vp-title">{item.title}</h3>
                  <p className="vp-desc">{item.desc}</p>
                </div>
              </Link>
            ) : (
              <>
                <div className="vp-left">
                  <div className="vp-icon" data-speed={0.9 - i * 0.2}>
                    {item.icon}
                  </div>
                </div>

                <div className="vp-body">
                  <h3 className="vp-title">{item.title}</h3>
                  <p className="vp-desc">{item.desc}</p>
                </div>
              </>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
