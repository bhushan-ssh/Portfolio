import { useState } from "react";
import { projects, asset, projectImageSrcSet } from "../data/content";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import Modal from "./Modal";
import Icon from "./Icon";
import "./Projects.css";

const filters = ["All", "Web", "Machine Learning"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [activeModal, setActiveModal] = useState(null);
  const selected = activeModal?.project;
  const visible = projects.filter(
    (project) => filter === "All" || project.category === filter,
  );
  const featuredProjects = visible.filter((project) => project.featured);
  const moreProjects = visible.filter((project) => !project.featured);
  return (
    <section
      id="projects"
      className="section projects-section"
      aria-label="Selected projects"
    >
      <div className="container">
        <div className="heading-row reveal">
          <SectionHeading
            number="02"
            label="SELECTED WORK"
            title="Ideas turned into"
            accent="something useful."
          >
            A selection of applications and ideas that reflect my interest in
            backend development and machine learning.
          </SectionHeading>
          <a
            className="text-link"
            href="https://github.com/bhushan-ssh"
            target="_blank"
            rel="noopener noreferrer"
          >
            More on GitHub <Icon name="arrow" />
          </a>
        </div>
        <div className="filter-bar" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
              <span>{item === "All" ? projects.length : projects.filter((project) => project.category === item).length}</span>
            </button>
          ))}
        </div>
        <p className="project-count" role="status" aria-live="polite" aria-atomic="true">
          Showing {visible.length} {filter === "All" ? "" : filter} projects
        </p>
        {featuredProjects.length > 0 && (
          <div className="project-group">
            <h3 className="project-group-title">Featured projects</h3>
            <div className={`project-grid ${featuredProjects.length === 2 ? "pair-project-grid" : "featured-project-grid"}`} key={filter}>
              {featuredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onPreview={() => setActiveModal({ type: "preview", project })}
                  onCaseStudy={() => setActiveModal({ type: "caseStudy", project })}
                />
              ))}
            </div>
          </div>
        )}
        {moreProjects.length > 0 && (
          <div className="project-group more-projects-group">
            <div className="project-group-heading">
              <h3 className="project-group-title">More projects</h3>
              <span>
                {moreProjects.length} {moreProjects.length === 1 ? "project" : "projects"}
              </span>
            </div>
            <div className={`project-grid ${moreProjects.length === 2 ? "pair-project-grid" : "more-projects-grid"}`} key={filter}>
              {moreProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onPreview={() => setActiveModal({ type: "preview", project })}
                  onCaseStudy={() => setActiveModal({ type: "caseStudy", project })}
                />
              ))}
            </div>
          </div>
        )}
        {activeModal?.type === "preview" && (
          <Modal
            label={`${selected.title} screenshot`}
            onClose={() => setActiveModal(null)}
            className="lightbox"
          >
            <h3>{selected.title}</h3>
            <p>{selected.subtitle}</p>
            <img
              src={asset(selected.image)}
              srcSet={projectImageSrcSet(selected)}
              sizes="(max-width: 700px) 90vw, 1000px"
              alt={selected.alt}
              width={selected.width}
              height={selected.height}
            />
            <a
              className="text-link"
              href={selected.repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore the source <Icon name="arrow" />
            </a>
          </Modal>
        )}
        {activeModal?.type === "caseStudy" && (
          <Modal
            label={`${selected.title} case study`}
            onClose={() => setActiveModal(null)}
            className="case-study-modal"
          >
            <article className="case-study-content">
              <p className="eyebrow">PROJECT CASE STUDY</p>
              <h2>{selected.title}</h2>
              <p className="case-study-subtitle">{selected.subtitle}</p>
              <div className="case-study-visual">
                <img
                  src={asset(selected.image)}
                  srcSet={projectImageSrcSet(selected)}
                  sizes="(max-width: 700px) 85vw, 900px"
                  alt={selected.alt}
                  width={selected.width}
                  height={selected.height}
                />
              </div>
              <div className="case-study-result">
                <span className="small-label">{selected.caseStudy.resultLabel ?? "RESULT"}</span>
                <p>{selected.result}</p>
                <small>{selected.caseStudy.outcome}</small>
              </div>
              <div className="case-study-grid">
                <section>
                  <h3>The problem</h3>
                  <p>{selected.caseStudy.problem}</p>
                </section>
                <section>
                  <h3>My contribution</h3>
                  <p>{selected.caseStudy.contribution}</p>
                </section>
                <section className="case-study-decisions">
                  <h3>Technical decisions</h3>
                  <ul>
                    {selected.caseStudy.decisions.map((decision) => (
                      <li key={decision}>{decision}</li>
                    ))}
                  </ul>
                </section>
              </div>
              {selected.caseStudy.gallery && (
                <section className="case-study-gallery" aria-label="Screenshots">
                  {selected.caseStudy.gallery.map((shot) => (
                    <figure key={shot.image} className={shot.height > shot.width ? "portrait" : undefined}>
                      <img
                        src={asset(shot.image)}
                        srcSet={projectImageSrcSet(shot)}
                        sizes="(max-width: 550px) 85vw, 900px"
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                      />
                      <figcaption>{shot.caption}</figcaption>
                    </figure>
                  ))}
                </section>
              )}
              <div className="case-study-footer">
                <div className="tech-list">
                  {selected.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <a
                  className="button button-primary"
                  href={selected.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View source on GitHub <Icon name="arrow" size={16} />
                </a>
              </div>
            </article>
          </Modal>
        )}
      </div>
    </section>
  );
}
