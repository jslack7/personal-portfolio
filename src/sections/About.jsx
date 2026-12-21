
import { ArrowUpRight, GraduationCap, Heart, Sparkles } from "lucide-react";
import FlowerSymbol from "../components/FlowerSymbol";

export default function About() {
  return (
    <section
      className="about-section"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="container">
        <div className="about-grid">
          <div className="about-photo-column">
            <div className="about-photo-frame">
              <img
                src="/images/profile.png"
                alt="Jessika, full-stack developer"
                className="about-photo"
                loading="lazy"
                decoding="async"
              />
            </div>

            <FlowerSymbol
              className="about-photo-flower"
              variant="original"
            />
          </div>

          <div className="about-text">
            <p className="section-eyebrow">Get to Know Me</p>

            <h2 id="about-title">
              A Little About <em>Me</em>
            </h2>

            <p>
              I'm Jessika, an early-career full-stack software developer
              and MBA graduate with a passion for bringing creative
              ideas to life through code.
            </p>

            <p>
              As a software developer trainee at Base Camp, I'm building
              practical experience with React, JavaScript, Python,
              Django, and relational databases.
            </p>

            <p>
              My background in financial operations, human resources,
              and administration informs my approach to software
              development. I value accessibility, data integrity,
              testing, and thoughtful user experiences.
            </p>

            <div className="about-highlights">
              <div className="about-highlight">
                <GraduationCap size={20} aria-hidden="true" />
                <span>Always Learning</span>
              </div>

              <div className="about-highlight">
                <Sparkles size={20} aria-hidden="true" />
                <span>Creative Thinking</span>
              </div>

              <div className="about-highlight">
                <Heart size={20} aria-hidden="true" />
                <span>Thoughtful Design</span>
              </div>
            </div>

            <a className="about-link" href="#skills">
              Explore My Skills
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
