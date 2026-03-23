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
  const paragraphs = message.body.split("\n");

  return (
    <section className="seasonPanel">
      <div className="seasonPosterTitle">{event.title}</div>
      <h2 className="seasonHeading">{message.heading}</h2>
      <div className="bodyCopy bodyCopyCenter">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
