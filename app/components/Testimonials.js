"use client";

import { useReveal } from "../hooks/useReveal";

const testimonials = [
  {
    id: 1,
    quote:
      "Стас сделал невозможное — за 3 дня мы получили контент, который конкуренты снимают месяцами. Охваты выросли в 5 раз.",
    author: "Алексей Морозов",
    role: "Директор по маркетингу, NØRD",
  },
  {
    id: 2,
    quote:
      "Минимум слов, максимум результата. Один ролик — и бренд зазвучал совсем по-другому.",
    author: "Мария Волкова",
    role: "Основатель, Studio M",
  },
  {
    id: 3,
    quote:
      "Работать со Стасом — это когда ты показываешь идею, а получаешь в десять раз мощнее. Профессионал с уникальным видением.",
    author: "Дмитрий Ковалёв",
    role: "CEO, Blackframe Agency",
  },
];

function QuoteIcon() {
  return (
    <svg
      className="testimonial__quote-icon"
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M11 7.5H7.5C5.57 7.5 4 9.07 4 11V17.5H10.5V11H7C7 9.34 8.34 8 10 8L11 7.5ZM20 7.5H16.5C14.57 7.5 13 9.07 13 11V17.5H19.5V11H16C16 9.34 17.34 8 19 8L20 7.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TestimonialCard({ testimonial, index }) {
  const ref = useReveal();

  return (
    <article
      ref={ref}
      className={`testimonial reveal reveal--deep reveal--stagger-${index + 1}`}
      id={`testimonial-${testimonial.id}`}
    >
      <QuoteIcon />
      <blockquote className="testimonial__text">
        {testimonial.quote}
      </blockquote>
      <div className="testimonial__author-block">
        <div
          className="testimonial__avatar"
          aria-hidden="true"
        >
          {testimonial.author.charAt(0)}
        </div>
        <div>
          <p className="testimonial__author">{testimonial.author}</p>
          <p className="testimonial__role">{testimonial.role}</p>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const labelRef = useReveal();

  return (
    <section
      className="testimonials"
      aria-label="Отзывы клиентов"
      id="testimonials"
    >
      <div className="container">
        <p
          ref={labelRef}
          className="section-label reveal reveal--short"
          id="testimonials-label"
        >
          Отзывы
        </p>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
