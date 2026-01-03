import { motion } from "framer-motion";
import { useEffect } from "react";
import heroBg from "../../2.jpg";

export default function Hero() {
  useEffect(() => {
    const handle = (e) => {
      const blobs = document.querySelectorAll('.blob');
      blobs.forEach((b, i) => {
        const speed = 0.02 + i * 0.01;
        const x = (e.clientX - window.innerWidth / 2) * speed;
        const y = (e.clientY - window.innerHeight / 2) * speed;
        b.style.transform = `translate(${x}px, ${y}px)`;
      });
    };

    window.addEventListener('mousemove', handle);
    return () => window.removeEventListener('mousemove', handle);
  }, []);
  return (
    <section
      id="home"
      className="relative overflow-hidden h-screen flex items-center text-center text-white"
    >
      {/* Background image + tinted overlay */}
      <img
        src={heroBg}
        alt="architecture"
        className="absolute inset-0 w-full h-full object-cover brightness-60 z-0"
      />

      {/* animated gradient overlay to add more graphic depth */}
      <div className="absolute inset-0 z-5 gradient-anim mix-blend-overlay opacity-80" />

      <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/10 to-black/50 z-10" />

      {/* Decorative SVG blobs (kept but stronger glow) */}
      <svg
        className="pointer-events-none absolute -left-44 -top-24 w-[560px] h-[560px] z-0 opacity-85 blob animate-blob-slow blob-glow"
        viewBox="0 0 600 600"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="g1" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.85" />
          </linearGradient>
          <filter id="f1" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="28" result="blur" />
            <feBlend in="SourceGraphic" in2="blur" />
          </filter>
        </defs>
        <g transform="translate(300,300)">
          <path fill="url(#g1)" filter="url(#f1)">
            <animate
              attributeName="d"
              dur="12s"
              repeatCount="indefinite"
              values="M120,-154C157,-116,170,-57,172,-1C174,55,165,110,129,144C92,178,28,190,-27,188C-82,187,-128,171,-163,134C-198,98,-221,40,-218,-17C-214,-74,-184,-129,-147,-168C-110,-206,-55,-228,-4,-220C47,-211,94,-172,120,-154Z;M132,-156C165,-125,168,-67,165,-11C162,45,153,90,121,128C90,167,36,196,-22,197C-80,198,-147,171,-176,125C-205,79,-197,14,-191,-43C-185,-100,-181,-144,-143,-179C-105,-214,-52,-240,-1,-238C50,-236,100,-205,132,-156Z;M120,-154C157,-116,170,-57,172,-1C174,55,165,110,129,144C92,178,28,190,-27,188C-82,187,-128,171,-163,134C-198,98,-221,40,-218,-17C-214,-74,-184,-129,-147,-168C-110,-206,-55,-228,-4,-220C47,-211,94,-172,120,-154Z"
            />
          </path>
        </g>
      </svg>

      <svg
        className="pointer-events-none absolute -right-36 bottom-8 w-[460px] h-[460px] z-0 opacity-70 blob animate-blob-fast blob-glow"
        viewBox="0 0 600 600"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="g2" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fb7185" stopOpacity="0.75" />
          </linearGradient>
        </defs>
        <g transform="translate(300,300)">
          <path fill="url(#g2)">
            <animate
              attributeName="d"
              dur="10s"
              repeatCount="indefinite"
              values="M80,-118C103,-100,121,-78,133,-53C146,-28,154,3,145,30C136,57,110,80,83,101C56,122,28,141,-3,150C-34,159,-68,158,-94,142C-120,125,-137,92,-153,56C-169,20,-183,-20,-169,-50C-156,-80,-116,-98,-84,-118C-52,-138,-26,-160,-2,-156C21,-153,41,-126,80,-118Z;M98,-132C127,-112,146,-83,158,-51C170,-19,174,17,162,45C150,73,121,92,92,112C63,131,33,151,-1,156C-35,161,-71,151,-102,131C-134,111,-160,79,-170,41C-179,3,-172,-41,-149,-68C-126,-95,-88,-106,-56,-120C-23,-134,6,-157,36,-160C65,-162,80,-153,98,-132Z;M80,-118C103,-100,121,-78,133,-53C146,-28,154,3,145,30C136,57,110,80,83,101C56,122,28,141,-3,150C-34,159,-68,158,-94,142C-120,125,-137,92,-153,56C-169,20,-183,-20,-169,-50C-156,-80,-116,-98,-84,-118C-52,-138,-26,-160,-2,-156C21,-153,41,-126,80,-118Z"
            />
          </path>
        </g>
      </svg>

      {/* Floating image card (adds more visual interest like modern personal sites) */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.9 }}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 w-72 md:w-96 z-30"
      >
        <div className="glass rounded-2xl overflow-hidden shadow-2xl transform-gpu rotate-6 hover:rotate-3 transition-transform duration-500">
          <img src={heroBg} alt="detail" className="w-full h-56 object-cover" />
          <div className="p-4 bg-black/30 text-left text-white">
            <div className="text-sm text-white/90">Featured</div>
            <div className="text-lg font-semibold">Residential Concept</div>
          </div>
        </div>
      </motion.div>

      <div className="relative z-20 max-w-4xl px-6 mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="h1 font-extrabold mb-4 leading-tight text-white"
        >
          Designing Stability.
          <br />
          Building Trust.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.8 }}
          className="text-xl md:text-xl text-white/90 mb-8 max-w-3xl mx-auto"
        >
          Fast, Reliable Structural & Architectural Design for Sri Lanka
        </motion.p>

        <div className="space-x-4 flex justify-center">
          <a
            href="#contact"
            className="btn-primary btn-primary-lg px-8 py-4 rounded-lg font-semibold shadow-lg"
          >
            Get a Concept Plan
          </a>
          <a
            href="#services"
            className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black bg-black/20"
          >
            Explore Services
          </a>
        </div>
      </div>
    </section>
  );
}
