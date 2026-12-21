
import {
    Braces,
    Code2,
    Database,
    GitBranch,
    Globe,
    Layers,
    LayoutTemplate,
    Palette,
    Server,
    Terminal,
    Wrench,
} from "lucide-react";

const skillGroups = [
    {
        title: "Programming Languages",
        description: "Languages used across my application development projects.",
        icon: Braces,
        skills: [
            { name: "JavaScript", icon: Braces },
            { name: "Python", icon: Terminal },
            { name: "Java", icon: Code2 },
            { name: "SQL", icon: Database },
        ],
    },
    {
        title: "Front-End Development",
        description: "Building responsive, accessible user interfaces.",
        icon: LayoutTemplate,
        skills: [
            { name: "HTML", icon: Code2 },
            { name: "CSS", icon: Palette },
            { name: "React", icon: Layers },
            { name: "Responsive Design", icon: Globe },
            { name: "Accessibility", icon: LayoutTemplate },
        ],
    },
    {
        title: "Back-End Development",
        description: "Application logic and server-side development.",
        icon: Server,
        skills: [
            { name: "Django", icon: Server },
            { name: "Spring Boot", icon: Server },
            { name: "REST APIs", icon: Globe },
            { name: "CRUD Operations", icon: Code2 },
        ],
    },
    {
        title: "Databases & Services",
        description: "Relational data, application services, and persistence.",
        icon: Database,
        skills: [
            { name: "PostgreSQL", icon: Database },
            { name: "SQLite", icon: Database },
            { name: "Supabase", icon: Database },
            { name: "Relational Databases", icon: Layers },
        ],
    },
    {
        title: "Development Tools",
        description: "Tools supporting collaboration, builds, and deployment.",
        icon: Wrench,
        skills: [
            { name: "Git", icon: GitBranch },
            { name: "GitHub", icon: Code2 },
            { name: "VS Code", icon: Code2 },
            { name: "Vite", icon: Layers },
            { name: "Vercel", icon: Globe },
            { name: "Node.js Development Tooling", icon: Terminal },
        ],
    },
    {
        title: "Engineering Practices",
        description: "Practices that support reliable, maintainable software.",
        icon: Code2,
        skills: [
            { name: "Object-Oriented Programming", icon: Braces },
            { name: "Unit Testing", icon: Code2 },
            { name: "Debugging", icon: Wrench },
            { name: "Pull Requests", icon: GitBranch },
            { name: "Technical Documentation", icon: LayoutTemplate },
            { name: "AI-Assisted Development & Verification", icon: Code2 },
        ],
    },
];

export default function Skills() {
    return (
        <section
            className="skills-section"
            id="skills"
            aria-labelledby="skills-title"
        >
            <div className="container">
                <div className="skills-heading">
                    <p className="section-eyebrow">What I Work With</p>

                    <h2 id="skills-title">
                        My Technical <em>Skills</em>
                    </h2>

                    <p>
                        A growing collection of technologies and tools I'm using
                        throughout my development journey.
                    </p>
                </div>

                <div className="skills-grid">
                    {skillGroups.map((group) => {
                        const GroupIcon = group.icon;

                        return (
                            <article className="skill-card" key={group.title}>
                                <div className="skill-card-icon">
                                    <GroupIcon
                                        size={25}
                                        strokeWidth={1.7}
                                        aria-hidden="true"
                                    />
                                </div>

                                <h3>{group.title}</h3>

                                <p className="skill-card-description">
                                    {group.description}
                                </p>

                                <ul className="skill-list">
                                    {group.skills.map((skill) => {
                                        const SkillIcon = skill.icon;

                                        return (
                                            <li key={skill.name}>
                                                <SkillIcon
                                                    size={17}
                                                    strokeWidth={1.8}
                                                    aria-hidden="true"
                                                />
                                                <span>{skill.name}</span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
