import { caseStudies } from "../data/caseStudies";

import { useState } from "react";
import {
    ArrowUpRight,
    BarChart3,
    BookOpen,
    ChevronDown,
    Code2,
    Flower2,
    Grid3X3,
} from "lucide-react";

const projects = [
    {
        id: "peaceful-planner",
        title: "My Peaceful Planner",
        category: "Personal Full-Stack Application",
        status: "Private Project",
        icon: Flower2,
        description:
            "A customizable planning application designed to make task management, routines, and everyday organization more approachable.",
        technologies: ["React", "Vite", "Supabase", "CSS", "PWA"],
        highlights: [
            "Developed task management, calendar, reminder, and personalization features.",
            "Designed responsive interfaces with accessibility preferences.",
            "Validated feature behavior through manual acceptance testing.",
            "Private repository. Technical walkthrough available upon request.",
        ],
        github: null,
        demo: null,
    },
    {
        id: "rooted-in-faith",
        title: "Rooted in Faith",
        category: "Privacy-Focused Full-Stack Application",
        status: "In Development",
        icon: BookOpen,
        description:
            "A private Scripture study application built around secure access, personalized research, and privacy-conscious software design.",
        technologies: ["React", "Supabase", "Vite", "MFA"],
        highlights: [
            "Implemented authentication, multi-factor authentication, and protected routes.",
            "Developed Scripture reader and navigation functionality.",
            "Scripture reader and navigation milestone passed 323 automated tests.",
            "Completed 37 manual acceptance checks for that milestone.",
            "Private repository. Technical walkthrough available upon request.",
        ],
        github: null,
        demo: null,
    },
    {
        id: "roompulse",
        title: "RoomPulse",
        category: "Collaborative Full-Stack Application",
        status: "Team Project",
        icon: BarChart3,
        description:
            "A real-time polling and survey application designed to connect organizers and participants through interactive presentations.",
        technologies: ["React", "JavaScript", "Supabase", "Vite", "Git"],
        highlights: [
            "Collaborated with a teammate on application architecture.",
            "Established shared components and Git feature branches.",
            "Contributed to organizer and participant experiences.",
            "Repository and demonstration links subject to team approval.",
        ],
        github: null,
        demo: null,
    },
    {
        id: "scripture-companion",
        title: "Rooted in Faith — Scripture Companion",
        category: "Python Automation & Document Engineering",
        status: "Validated Release",
        icon: BookOpen,
        description:
            "A navigable digital Scripture companion generated through Python-based document assembly and validation workflows.",
        technologies: ["Python", "ReportLab", "PDF Validation"],
        highlights: [
            "Developed a document generation pipeline with internal navigation.",
            "Implemented Scripture data integrity and layout validation checks.",
            "Completed 40 manual Goodnotes acceptance checks.",
            "Maintained release validation documentation.",
            "Private repository and distribution.",
        ],
        github: null,
        demo: null,
    },
    {
        id: "library-checkout",
        title: "Library Checkout",
        category: "Back-End Development",
        status: "Completed Coursework",
        icon: Code2,
        description:
            "A Django library management application for managing books, members, availability, and checkout operations.",
        technologies: ["Python", "Django", "SQL", "HTML"],
        highlights: [
            "Developed relational book and member models.",
            "Implemented Django views, templates, and forms.",
            "Tested availability rules and duplicate checkout handling.",
            "Completed as part of Base Camp coursework.",
        ],
        github: null,
        demo: null,
    },
];

const additionalProjects = [
    {
        id: "minefinder",
        title: "MineFinder",
        category: "Python Application",
        status: "Completed",
        icon: Grid3X3,
        description:
            "A Python-based Minesweeper game featuring interactive gameplay, object-oriented programming, and SQLite score tracking.",
        technologies: ["Python", "SQLite", "OOP"],
        highlights: [
            "Built game logic and a playable Minesweeper board.",
            "Used Python classes to organize the application.",
            "Implemented a scoreboard using SQLite.",
        ],
        github: "https://github.com/jslack7/MineFinder",
        demo: null,
    },
    {
        id: "frida-kahlo",
        title: "Frida Kahlo Website",
        category: "Front-End Development",
        status: "Completed",
        icon: BookOpen,
        description:
            "A creative website exploring the life and artwork of Frida Kahlo using foundational front-end technologies.",
        technologies: ["HTML", "CSS"],
        highlights: [
            "Structured page content using semantic HTML.",
            "Created a cohesive visual design using CSS.",
            "Practiced responsive page layout and front-end fundamentals.",
        ],
        github: "https://github.com/jslack7/GOAT-project",
        demo: "https://jslack7.github.io/GOAT-project/",
    },
];

function ProjectCard({ project }) {
    const [expanded, setExpanded] = useState(false);
    const ProjectIcon = project.icon;

    const headingId = `${project.id}-title`;
    const detailsId = `${project.id}-details`;

    return (
        <article
            className="project-card"
            aria-labelledby={headingId}
        >
            <div className="project-card-top">
                <div className="project-icon">
                    <ProjectIcon
                        size={26}
                        strokeWidth={1.6}
                        aria-hidden="true"
                    />
                </div>
                <span className="project-status">
                    {project.status}
                </span>
            </div>

            {caseStudies[project.id]?.images?.[0] && (
                <a
                    className="project-preview"
                    href={`#case-study/${project.id}`}
                    aria-label={`View ${project.title} case study`}
                >
                    <img
                        src={caseStudies[project.id].images[0].src}
                        alt={caseStudies[project.id].images[0].alt}
                        loading="lazy"
                        decoding="async"
                    />
                </a>
            )}

            <p className="project-category">
                {project.category}
            </p>

            <h3 id={headingId}>{project.title}</h3>

            <p className="project-description">
                {project.description}
            </p>

            <ul
                className="project-technologies"
                aria-label={`Technologies used for ${project.title}`}
            >
                {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                ))}
            </ul>

            {Object.hasOwn(caseStudies, project.id) && (
                <a
                    className="project-case-study-link"
                    href={`#case-study/${project.id}`}
                >
                    Read Case Study
                    <ArrowUpRight size={16} aria-hidden="true" />
                </a>
            )}

            <div className="project-card-bottom">
                <button
                    className="project-details-toggle"
                    type="button"
                    aria-label={
                        expanded
                            ? `Show less about ${project.title}`
                            : `View details about ${project.title}`
                    }
                    aria-expanded={expanded}
                    aria-controls={detailsId}
                    onClick={() => setExpanded((current) => !current)}
                >
                    {expanded ? "Show Less" : "View Details"}

                    <ChevronDown
                        size={17}
                        className={expanded ? "chevron-expanded" : ""}
                        aria-hidden="true"
                    />
                </button>

                <div className="project-links">
                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} on GitHub (opens in a new tab)`}
                            title="GitHub repository"
                        >
                            <Code2
                                size={19}
                                aria-hidden="true"
                            />
                        </a>
                    )}

                    {project.demo && (
                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} live demo (opens in a new tab)`}
                            title="Live demo"
                        >
                            <ArrowUpRight
                                size={19}
                                aria-hidden="true"
                            />
                        </a>
                    )}
                </div>
            </div>

            <div
                id={detailsId}
                className="project-expanded-details"
                role="region"
                aria-labelledby={headingId}
                hidden={!expanded}
            >
                {expanded && (
                    <>
                        <h4>Project Highlights</h4>
                        <ul>
                            {project.highlights.map((highlight) => (
                                <li key={highlight}>{highlight}</li>
                            ))}
                        </ul>
                    </>
                )}
            </div>
        </article>
    );
}

export default function Projects() {
    return (
        <section
            className="projects-section"
            id="projects"
            aria-labelledby="projects-title"
        >
            <div className="container">
                <div className="projects-heading">
                    <p className="section-eyebrow">
                        Selected Work
                    </p>

                    <h2 id="projects-title">
                        Featured <em>Projects</em>
                    </h2>

                    <p>
                        A collection of projects that reflect my growth as a developer,
                        from foundational front-end work to full-stack applications.
                    </p>
                </div>

                <div className="projects-grid">
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}
                </div>

                <div className="projects-heading" style={{ marginTop: "3rem" }}>
                    <h2>Additional <em>Projects</em></h2>
                </div>

                <div className="projects-grid">
                    {additionalProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
