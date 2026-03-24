type AccessPanelProps = {
  access: {
    mapEmbedUrl: string;
    venueLabel: string;
    address: string;
    phone: string;
    parking: string;
  };
};

export function AccessPanel({ access }: AccessPanelProps) {
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(access.address)}`;

  return (
    <section className="accessPanel">
      <div className="mapCard">
        <a
          className="socialPill"
          href={mapHref}
          rel="noreferrer"
          target="_blank"
        >
          <span className="socialPillIcon" aria-hidden="true">
            ↗
          </span>
          <span>マップで開く</span>
        </a>
        <iframe
          className="mapFrame"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={access.mapEmbedUrl}
          title="会場の地図"
        />
      </div>
      <dl className="accessList">
        <div>
          <dt>開催場所</dt>
          <dd>{access.venueLabel}</dd>
        </div>
        <div>
          <dt>住所</dt>
          <dd>{access.address}</dd>
        </div>
        <div>
          <dt>電話番号</dt>
          <dd>{access.phone}</dd>
        </div>
        <div>
          <dt>駐車場</dt>
          <dd className="accessParkingNote">
            <span className="accessParkingIcon" aria-hidden="true">🅿</span>
            {access.parking}
          </dd>
        </div>
      </dl>
    </section>
  );
}
