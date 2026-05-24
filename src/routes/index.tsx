import { TerminalIcon } from "@phosphor-icons/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import SkillCard from "#/components/SkillCard";
import { dummySkills } from "#/lib/dummy-skills";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div id="home">
      <section className="hero">
        <div className="copy">
          <h1>
            The Registry for <br />
            <span className="text-gradient">Agentic Intelligence</span>
          </h1>
          <p>
            Discover, share, and deploy skills for AI agents and automation
            tools.
          </p>
        </div>
        <div className="actions">
          <Link to="/skills" className="btn-primary">
            <TerminalIcon size={32} />
            Browse Registry
          </Link>
          <Link to="/skills/new" className="btn-secondary">
            Publish Skills
          </Link>
        </div>
      </section>

      <section className="latest">
        <div className="space-y-2">
          <h2>
            Recently created <span className="text-gradient">skills</span>
          </h2>
          <p>
            Latest skills loaded from the database in descending creation order
          </p>
        </div>

        <div>
          {dummySkills.length === 0 ? (
            <div className="empty-state">
              <p>No skills found. Be the first to publish one!</p>
            </div>
          ) : (
            <div className="skills-grid">
              {dummySkills.map((skill) => (
                <SkillCard key={skill.id} {...skill} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
