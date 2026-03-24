type HeroPanelProps = {
  brand: {
    japaneseName: string;
    englishName: string;
    subheading: string;
  };
  event: {
    eyebrow: string;
    title: string;
    dateYear: string;
    date: string;
    weekday: string;
    time: string;
    venue: string;
  };
  assets: {
    heroIllustration: string;
  };
};

export function HeroPanel({ assets, brand, event }: HeroPanelProps) {
  return (
    <section className="heroPanel">
      <div className="heroBrandZone">
        <div className="brandLockup">
          <p className="brandSubheading">{brand.subheading}</p>
          <div className="brandRow">
            <h1 className="brandJapanese">{brand.japaneseName}</h1>
            <p className="brandEnglish">{brand.englishName}</p>
          </div>
        </div>
      </div>
      <div className="heroTitleBlock">
        <div className="heroBadge" aria-label={event.eyebrow}>
          <span className="heroBadgeArc" />
          <span className="heroBadgeLabel">{event.eyebrow}</span>
          <span className="heroBadgeArc heroBadgeArcBottom" />
        </div>
        <h2 className="heroTitle">
          {event.title.split('\n').map((line, i, arr) => (
            <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
          ))}
        </h2>
        <div className="heroDateRow">
          <span className="heroDateYear">{event.dateYear}</span>
          <span className="heroDateValue">{event.date}</span>
          <span className="heroDateWeekday">{event.weekday}</span>
        </div>
        <p className="heroMeta">{event.time}</p>
        <p className="heroVenue">{event.venue}</p>
      </div>
      <div className="heroEmblemWrap">
        <img
          alt=""
          aria-hidden="true"
          className="heroEmblem"
          src={assets.heroIllustration}
        />
      </div>
    </section>
  );
}
