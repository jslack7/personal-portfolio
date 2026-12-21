import { ArrowLeft } from "lucide-react";
import { caseStudies } from "../data/caseStudies";

export default function CaseStudy({ projectId }) {
    const project = Object.hasOwn(caseStudies, projectId)
        ? caseStudies[projectId]
        : null;

    if (!project) {
        return (
            <section className="case-study-page container">
                <h1 id="case-study-title" tabIndex={-1}>
                    Project Not Found
                </h1>

                <a href="#projects" className="case-study-back">
                    Return to Projects
                </a>
            </section>
        );
    }

    return (
        <section
            className="case-study-page container"
            aria-labelledby="case-study-title"
        >
            <a href="#projects" className="case-study-back">
                <ArrowLeft size={18} aria-hidden="true" />
                Back to Projects
            </a>

            <header className="case-study-header">
                <p className="section-eyebrow">
                    {project.category}
                </p>

                <h1 id="case-study-title" tabIndex={-1}>
                    {project.title}
                </h1>

                <span className="project-status">
                    {project.status}
                </span>

                <p>{project.description}</p>

                <ul
                    className="project-technologies"
                    aria-label="Project technologies"
                >
                    {project.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                    ))}
                </ul>
            </header>

            {project.images.length > 0 && (
                <section className="case-study-gallery">
                    <h2>Application Showcase</h2>

                    <div className="case-study-gallery-grid">
                        {project.images.map((image) => (
                            <figure
                                className="case-study-image"
                                key={image.src}
                            >
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    loading="lazy"
                                    decoding="async"
                                />

                                {image.caption && (
                                    <figcaption>
                                        {image.caption}
                                    </figcaption>
                                )}
                            </figure>
                        ))}
                    </div>
                </section>
            )}

            <div className="case-study-grid">
                <article className="case-study-panel">
                    <h2>Project Overview</h2>
                    <p>{project.overview}</p>
                </article>

                <article className="case-study-panel">
                    <h2>Technical Architecture</h2>
                    <p>{project.architecture}</p>
                </article>

                <article className="case-study-panel">
                    <h2>My Contributions</h2>

                    <ul>
                        {project.contributions.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </article>

                <article className="case-study-panel">
                    <h2>Testing &amp; Validation</h2>

                    <ul>
                        {project.validation.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </article>
            </div>

            <article className="case-study-panel">
                <h2>Engineering Reflection</h2>
                <p>{project.reflection}</p>
            </article>

            <p className="case-study-privacy">
                Source code is maintained privately.
                A technical walkthrough may be available upon request.
            </p>

            <a href="#contact" className="button button-primary">
                Get in Touch
            </a>
        </section>
    );
}
