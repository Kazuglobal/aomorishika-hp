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
