import { useEffect, useRef } from "react";
import ExpositionMagazine3D from "./ExpositionMagazine3D";

export default function ExpositionHero() {
  const root = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = root.current?.querySelector("#expo-particles");
    if (!canvas) return undefined;

    const context = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    let raf = 0;

    const size = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      particles = Array.from({ length: Math.min(70, Math.floor(width / 22)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.3,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        a: Math.random() * 0.5 + 0.1,
      }));
    };

    const paintParticle = (particle) => {
      const gradient = context.createRadialGradient(
        particle.x,
        particle.y,
        0,
        particle.x,
        particle.y,
        particle.r * 4
      );
      gradient.addColorStop(0, `rgba(220,183,137,${particle.a})`);
      gradient.addColorStop(1, "rgba(220,183,137,0)");
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.r * 4, 0, 7);
      context.fill();
    };

    size();
    window.addEventListener("resize", size);

    const draw = () => {
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        if (!prefersReducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < 0) particle.x = width;
          if (particle.x > width) particle.x = 0;
          if (particle.y < 0) particle.y = height;
          if (particle.y > height) particle.y = 0;
          particle.a += (Math.random() - 0.5) * 0.02;
          particle.a = Math.max(0.05, Math.min(0.6, particle.a));
        }
        paintParticle(particle);
      }

      if (!prefersReducedMotion) {
        raf = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, []);

  return (
    <section id="top" ref={root} className="expo-hero-section">
      <div className="expo-glow expo-glow-1" />
      <div className="expo-glow expo-glow-2" />
      <canvas
        id="expo-particles"
        className="absolute inset-0 z-[1] pointer-events-none w-full h-full"
      />

      <div className="expo-hero-shell">
        <div className="expo-hero-copy">
          <div className="expo-hero-eyebrow">
            <span />
            <strong>Bridging Innovation · Inspiring Excellence</strong>
          </div>

          <h1 className="expo-hero-title">
            <span className="expo-hero-stagger">Where Management</span>
            <span className="expo-hero-stagger expo-gold-sheen">Meets Technology</span>
          </h1>

          <p className="expo-hero-lead expo-hero-stagger">
            The premier business publication of the University of Kelaniya, bridging
            academia and industry through expert insight, emerging trends, and thought
            leadership.
          </p>

          <div className="expo-hero-actions expo-hero-stagger">
            <a href="#time-line" className="expo-btn-primary">
              Explore Event Universe <span>→</span>
            </a>
            <a href="#community-voices" className="expo-btn-ghost">
              Hear Community Voices
            </a>
          </div>
        </div>

        <div className="expo-hero-media">
          <ExpositionMagazine3D />
        </div>
      </div>

      <div className="expo-scroll-cue expo-hero-stagger">
        <span className="expo-mouse" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
