import { CountdownTimer } from "./CountdownTimer";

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
    deadlineIso: string;
    shareText: string;
  };
  event: {
    calendarTitle: string;
    calendarStart: string;
    calendarEnd: string;
    calendarLocation: string;
    venue: string;
  };
};

function buildCalendarUrl(event: RsvpPanelProps["event"], details: string): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.calendarTitle,
    dates: `${event.calendarStart}/${event.calendarEnd}`,
    details,
    location: event.calendarLocation,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function buildLineShareUrl(text: string): string {
  const url = typeof window !== "undefined" ? window.location.href : "";
  return `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
}

export function RsvpPanel({ links, rsvp, event }: RsvpPanelProps) {
  const calendarUrl = buildCalendarUrl(event, rsvp.body.replace(/\n/g, " "));
  const lineUrl = buildLineShareUrl(rsvp.shareText);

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

          <CountdownTimer
            deadlineIso={rsvp.deadlineIso}
            deadlineLabel={rsvp.deadline}
          />

          <p className="rsvpDeadline">
            <span className="rsvpDeadlineLabel">締切：</span>
            {rsvp.deadline}
          </p>

          {/* Primary CTA */}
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

          {/* Action sub-buttons */}
          <div className="rsvpActionRow">
            <a
              className="rsvpSubButton rsvpSubButton--line"
              href={lineUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LINEで友達にシェアする"
            >
              <span className="rsvpSubButtonIcon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.064-.022.134-.032.199-.032.211 0 .391.09.51.25l2.444 3.317V8.108c0-.345.282-.63.63-.63.345 0 .628.285.628.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                </svg>
              </span>
              LINEで友達に教える
            </a>
            <a
              className="rsvpSubButton rsvpSubButton--calendar"
              href={calendarUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Googleカレンダーに追加する"
            >
              <span className="rsvpSubButtonIcon" aria-hidden="true">📅</span>
              カレンダーに追加
            </a>
          </div>
        </div>

        {/* Notion form iframe — styled inline */}
        <div className="notionFormWrap">
          <div className="notionFormHeader">
            <span className="notionFormHeaderDot" aria-hidden="true" />
            <span className="notionFormHeaderDot" aria-hidden="true" />
            <span className="notionFormHeaderDot" aria-hidden="true" />
            <p className="notionFormHeaderTitle">{links.iframeTitle}</p>
          </div>
          <div className="notionFrameOuter">
            <div className="notionFrameCover" aria-hidden="true" />
            <iframe
              className="notionFrame"
              src={links.embedUrl}
              title={links.iframeTitle}
              loading="lazy"
              allow="clipboard-write"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
