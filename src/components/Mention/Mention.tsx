import React from "react";
import "./style.css";
import Avatar from "../Avatar/Avatar";

export type MentionPropsType = {
  /** Display name (text without the leading @). */
  name: string;
  /** Optional avatar image URL. */
  picUrl?: string;
  /** Hover tooltip / accessible description. */
  title?: string;
  className?: string;
};

/**
 * Inline @mention chip (Figma: Mention). Renders `@name` with an optional
 * avatar; the `@` is decorative for assistive tech in most contexts, so the
 * full text remains the accessible name.
 */
const Mention: React.FC<MentionPropsType> = ({ name, picUrl, title, className }) => {
  return (
    <span
      className={`mention ${className ? className : ""}`.trim()}
      title={title}
      data-testid="mention"
    >
      {picUrl ? <Avatar picUrl={picUrl} size="xs" /> : null}
      <span className="mention-at" aria-hidden="true">
        @
      </span>
      <span className="mention-name">{name}</span>
    </span>
  );
};

Mention.displayName = "Mention";

export default Mention;
