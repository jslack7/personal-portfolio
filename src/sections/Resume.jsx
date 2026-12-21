
import {
    ArrowDownToLine,
    BriefcaseBusiness,
    GraduationCap,
    FileText,
} from "lucide-react";

const highlights = [
    {
        icon: GraduationCap,
        title: "Software Development Education",
        description:
            "Software development training at Base Camp, complemented by an MBA in Human Resources Leadership.",
    },
    {
        icon: BriefcaseBusiness,
        title: "Professional Experience",
        description:
            "Professional experience in financial operations, human resources, compliance, process improvement, and team leadership.",
    },
    {
        icon: FileText,
        title: "Technical Growth",
        description:
            "Building applications with React, Python, Django, PostgreSQL, and Supabase, supported by testing and technical documentation.",
    },
];

export default function Resume() {
    return (
        <section
            className="resume-section"
            id="resume"
            aria-labelledby="resume-title"
        >
            <div className="container resume-container">
                <div className="resume-content">
                    <p className="section-eyebrow">My Background</p>

                    <h2 id="resume-title">
                        Experience & <em>Education</em>
                    </h2>

                    <p className="resume-intro">
                        My journey into software development combines full-stack
                        technical training with professional experience in
                        financial operations, human resources, and leadership.
                    </p>

                    <p className="resume-intro">
                        My projects emphasize thoughtful user experiences,
                        maintainable code, data integrity, and software
                        validation.
                    </p>

                    <a
                        className="resume-download"
                        href={`${import.meta.env.BASE_URL}Jessika_Slack_Software_Developer_Resume.pdf`}
                        download="Jessika_Slack_Software_Developer_Resume.pdf"
                    >
                        <ArrowDownToLine size={19} aria-hidden="true" />
                        Download My Resume
                    </a>
                </div>

                <div className="resume-highlights">
                    {highlights.map((highlight) => {
                        const HighlightIcon = highlight.icon;

                        return (
                            <article className="resume-highlight" key={highlight.title}>
                                <div className="resume-highlight-icon">
                                    <HighlightIcon
                                        size={23}
                                        strokeWidth={1.7}
                                        aria-hidden="true"
                                    />
                                </div>

                                <div>
                                    <h3>{highlight.title}</h3>
                                    <p>{highlight.description}</p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
