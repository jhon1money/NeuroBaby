import { useEffect, useRef, useState } from "react";

const easeOutCubic = (value) => 1 - Math.pow(1 - value, 3);

export default function AnimatedCounter({ value, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setCount(value);
      return undefined;
    }

    let frameId = 0;
    let startTime = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        const animate = (timestamp) => {
          if (!startTime) {
            startTime = timestamp;
          }

          const progress = Math.min((timestamp - startTime) / 1500, 1);
          setCount(Math.round(easeOutCubic(progress) * value));

          if (progress < 1) {
            frameId = requestAnimationFrame(animate);
          }
        };

        frameId = requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.45 },
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [value]);

  return (
    <span ref={elementRef}>
      {prefix}
      {new Intl.NumberFormat("es-ES").format(count)}
      {suffix}
    </span>
  );
}
