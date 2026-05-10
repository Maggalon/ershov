"use client";

import { useReveal } from "../hooks/useReveal";
import Image from "next/image";

/* Project data — placeholder names & descriptions from copy */
const projects = [
  {
    id: "01",
    title: "Проект 01",
    desc: "Рекламная кампания для бренда. Полный цикл: от идеи до финального монтажа.",
    layout: "wide",
  },
  {
    id: "02",
    title: "Проект 02",
    desc: "Серия визуалов для продуктового запуска. Минимум кадров — максимум охвата.",
    layout: "square",
  },
  {
    id: "03",
    title: "Проект 03",
    desc: "Имиджевый ролик. Одно видео — рост узнаваемости на 300%.",
    layout: "square",
  },
  {
    id: "04",
    title: "Проект 04",
    desc: "Контент для соцсетей. Системный подход: от стратегии до продакшна.",
    layout: "wide",
  },
];

function ProjectCard({ project, stagger = 0 }) {
  const ref = useReveal();
  const isWide = project.layout === "wide";

  return (
    <article
      ref={ref}
      className={`project reveal reveal--deep reveal--stagger-${stagger + 1}`}
      id={`project-${project.id}`}
    >
      <div
        className={`project__media-wrapper ${
          isWide
            ? "project__media-wrapper--wide"
            : "project__media-wrapper--square"
        }`}
      >
        <Image
          src={`/project-${project.id}.png`}
          alt={`${project.title} — превью`}
          fill
          className="project__media"
        />
      </div>
      <p className="project__index">{project.id}</p>
      <h3 className="project__title">{project.title}</h3>
      <p className="project__desc">{project.desc}</p>
    </article>
  );
}

export default function Works() {
  const labelRef = useReveal();

  /* Separate wide (01, 04) and paired (02, 03) */
  const project01 = projects[0];
  const project02 = projects[1];
  const project03 = projects[2];
  const project04 = projects[3];

  return (
    <section id="works" className="works" aria-label="Избранные работы">
      <div className="container">
        <p
          ref={labelRef}
          className="section-label reveal reveal--short"
          id="works-label"
        >
          Избранные работы
        </p>

        {/* Project 01 — full width */}
        <ProjectCard project={project01} stagger={0} />

        {/* Projects 02 & 03 — two-column grid */}
        <div className="projects-grid">
          <ProjectCard project={project02} stagger={1} />
          <ProjectCard project={project03} stagger={2} />
        </div>

        {/* Project 04 — full width */}
        <ProjectCard project={project04} stagger={3} />
      </div>
    </section>
  );
}
