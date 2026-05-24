import {
  ArrowFatUpIcon,
  ArrowUpRightIcon,
  BookmarkIcon,
  ChatIcon,
  CheckIcon,
  CopyIcon,
} from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const SkillCard = ({
  authorEmail,
  category,
  tags,
  createdAt,
  description,
  installCommand,
  title,
}: SkillRecord) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setCopied(false);
    }, 1500);

    return () => window.clearTimeout(timeoutId);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopied(true);
    } catch {
      console.error("Failed to copy install command:", error);
      // TODO: Show user-facing error toast or message
    }
  };

  return (
    <article className="skill-card">
      <Link to="/skills" aria-label={`Open ${title}`} className="overlay" />

      <div className="chrome">
        <div className="chrome-bar">
          <div className="lights">
            <div className="light red" />
            <div className="light amber" />
            <div className="light green" />
          </div>
          <div className="host">registry.sh</div>
        </div>
      </div>

      <div className="body">
        <div className="meta">
          <div className="author">
            <img src="/logo512.png" alt="author avatar" className="avatar" />
            <div className="author-copy">
              <p>Shubham</p>
              <p>{createdAt ? new Date(createdAt).toLocaleDateString() : ""}</p>
            </div>
          </div>
          <p className="category">{category}</p>
        </div>

        <div className="summary">
          <Link to="skills" className="title-tank">
            <h3>{title}</h3>
          </Link>
          <p>{description}</p>
        </div>
        <div className="command">
          <div className="command-copy">
            <span>{">_"}</span>
            <p>{installCommand}</p>
          </div>
          <button
            type="button"
            className="copy"
            onClick={handleCopy}
            aria-label={
              copied ? "Copied install command" : "Copy install command"
            }
            title={copied ? "Copied" : "Copy"}
          >
            {copied ? (
              <CheckIcon size={16} weight="bold" />
            ) : (
              <CopyIcon size={16} weight="bold" />
            )}
          </button>
        </div>
        <div className="footer">
          <div className="stats">
            <button type="button" className="upvote" disabled>
              <ArrowFatUpIcon size={16} fill="currentColor" weight="fill" />
              <span>{tags.length}</span>
            </button>
            <div className="comments">
              <ChatIcon size={16} />
              <span>{authorEmail ? 1 : 0}</span>
            </div>
          </div>

          <div className="actions">
            <Link to="/skills" className="open">
              <span>Open</span>
              <ArrowUpRightIcon size={16} />
            </Link>
            <button
              type="button"
              className="save"
              aria-label="Saved state"
              disabled
            >
              <BookmarkIcon size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default SkillCard;
