type RsvpPanelProps = {
  links: {
    label: string;
    embedUrl: string;
    iframeTitle: string;
  };
  rsvp: {
    heading: string;
    eyebrow: string;
    body: string;
    buttonLabel: string;
    deadline: string;
  };
};

export function RsvpPanel({ links, rsvp }: RsvpPanelProps) {
  return (
    <section className="rsvpSection" aria-label={rsvp.heading}>
      <div className="rsvpInner">
        <div className="sectionHeader">
          <span className="sectionRule" aria-hidden="true" />
          <div className="sectionHeaderText">
            <p className="sectionEyebrow">{rsvp.eyebrow}</p>
            <h2 className="sectionTitle">{rsvp.heading}</h2>
          </div>
          <span className="sectionRule" aria-hidden="true" />
        </div>

        <div className="rsvpContent">
          <p className="rsvpBody">{rsvp.body}</p>
          <p className="rsvpDeadline">
            <span className="rsvpDeadlineLabel">締切：</span>
            {rsvp.deadline}
          </p>
          <a
            className="rsvpButton"
            href={links.embedUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={links.iframeTitle}
          >
            <span className="rsvpButtonIcon" aria-hidden="true">✉</span>
            {rsvp.buttonLabel}
          </a>
        </div>

        <div className="rsvpFrameWrap">
          <p className="rsvpFrameLabel">{links.label}</p>
          <iframe
            className="rsvpFrame"
            src={links.embedUrl}
            title={links.iframeTitle}
            loading="lazy"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
