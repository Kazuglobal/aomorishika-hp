type SeasonMessagePanelProps = {
  event: {
    title: string;
  };
  message: {
    heading: string;
    body: string;
  };
};

export function SeasonMessagePanel({
  event,
  message,
}: SeasonMessagePanelProps) {
  const paragraphs = message.body.split("\n").filter(Boolean);

  return (
    <section className="seasonPanel">
      <div className="seasonPosterTitle">{event.title}</div>
      <div className="seasonDivider" aria-hidden="true" />
      <h2 className="seasonHeading">{message.heading}</h2>
      <div className="seasonDivider" aria-hidden="true" />
      <div className="bodyCopy bodyCopyCenter">
        {paragraphs.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
