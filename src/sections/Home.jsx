
import { ArrowDown, ArrowRight } from "lucide-react";
import FloatingFlowers from "../components/FloatingFlowers";

export default function Home() {
    return (
        <section className="hero" id="home" aria-labelledby="hero-title">
            <FloatingFlowers />

            <div className="hero-content container">
                <p className="hero-eyebrow">
                    Welcome to my portfolio
                </p>

                <h1 id="hero-title">
                    Hi, I'm <span>Jessika.</span>
                </h1>

                <p className="hero-subtitle">
                    Full-Stack Software Developer &amp; Creative Problem Solver
                </p>

                <p className="hero-description">
                    I combine software development, business experience,
                    and creative thinking to build thoughtful applications
                    with React, Python, Django, and relational databases.
                </p>

                <div className="hero-actions">
                    <a className="button button-primary" href="#projects">
                        Explore My Projects
                        <ArrowRight size={18} aria-hidden="true" />
                    </a>

                    <a className="button button-secondary" href="#resume">
                        View My Resume
                        <ArrowDown size={18} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    );
}
