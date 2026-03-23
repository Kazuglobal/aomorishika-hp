type IntroPanelProps = {
  intro: {
    body: string;
    socialLabel: string;
    socialUrl: string;
  };
};

export function IntroPanel({ intro }: IntroPanelProps) {
  const paragraphs = intro.body.split("\n");

  return (
    <section className="introPanel">
      <div className="bodyCopy">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <a
        className="socialPill"
        href={intro.socialUrl}
        rel="noreferrer"
        target="_blank"
      >
        <span className="socialPillIcon" aria-hidden="true">
          ◎
        </span>
        <span>{intro.socialLabel}</span>
      </a>
    </section>
  );
}
