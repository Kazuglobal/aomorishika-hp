type QrPanelProps = {
  links: {
    label: string;
    embedUrl: string;
    iframeTitle: string;
  };
};

export function QrPanel({ links }: QrPanelProps) {
  return (
    <section className="qrPanel">
      <p className="qrLabel">{links.label}</p>
      <a
        className="qrCtaButton"
        href={links.embedUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={links.iframeTitle}
      >
        <span className="qrCtaIcon" aria-hidden="true">✉</span>
        フォームを開く
      </a>
      <iframe
        allowFullScreen
        className="attendanceFrame"
        loading="lazy"
        src={links.embedUrl}
        title={links.iframeTitle}
      />
    </section>
  );
}
