"use client";

import { useReveal } from "../hooks/useReveal";
import Image from "next/image";

export default function Hero() {
  const headlineRef = useReveal();
  const subRef = useReveal();
  const ctaRef = useReveal();

  const handleScrollDown = () => {
    const target = document.getElementById("works");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero" aria-label="Главная">
      {/* Background — dark elevated surface as placeholder for cinematic media */}
      <div className="hero__bg" aria-hidden="true">
        <Image
          src="/hero-image.jpg"
          alt="Background"
          fill
          priority
          className="hero__bg-image"
        />
      </div>

      {/* Gradient overlay */}
      <div className="hero__overlay" aria-hidden="true" />

      {/* Content */}
      <div className="hero__content">
        <h1
          ref={headlineRef}
          className="hero__headline reveal"
          id="hero-headline"
        >
          Визуал, который продаёт без слов.
        </h1>

        <p
          ref={subRef}
          className="hero__subheadline reveal reveal--delay-1"
          id="hero-subheadline"
        >
          Стас Ершов — создаю контент, который бренды ставят на главную.
        </p>

        <button
          ref={ctaRef}
          className="hero__cta reveal reveal--delay-2"
          onClick={handleScrollDown}
          id="hero-cta"
          aria-label="Прокрутить к работам"
        >
          Смотреть работы{" "}
          <span className="hero__cta-arrow" aria-hidden="true">
            ↓
          </span>
        </button>
      </div>
    </section>
  );
}
