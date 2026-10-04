import React, { useEffect, useRef, useState } from "react";

export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string; as?: any }> = ({
  children, delay = 0, className = "", as: Tag = "div",
}) => {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`lm-reveal ${inView ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
};

export const WordReveal: React.FC<{ text: string; className?: string; start?: number; highlight?: string[] }> = ({
  text, className = "", start = 0, highlight = [],
}) => (
  <span className={className}>
    {text.split(" ").map((w, i) => (
      <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
        <span
          className={`lm-word ${highlight.includes(w.replace(/[.,]/g, "")) ? "lm-shimmer italic" : ""}`}
          style={{ animationDelay: `${start + i * 70}ms` }}
        >
          {w}&nbsp;
        </span>
      </span>
    ))}
  </span>
);

export const useParallax = (factor = 0.15) => {
  const [y, setY] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setY(window.scrollY * factor));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [factor]);
  return y;
};

export const SectionLabel: React.FC<{ n: string; children: React.ReactNode }> = ({ n, children }) => (
  <span className="lm-eyebrow"><span className="text-lm-body">{n}</span> — {children}</span>
);
