type GalleryItem = {
  caption: string;
  year: string;
  photoIndex: number;
};

type GalleryPanelProps = {
  heading: string;
  subheading: string;
  items: GalleryItem[];
};

export function GalleryPanel({ heading, subheading, items }: GalleryPanelProps) {
  return (
    <section className="gallerySection" aria-label={heading}>
      <div className="gallerySectionInner">
        <div className="sectionHeader">
          <span className="sectionRule" aria-hidden="true" />
          <div className="sectionHeaderText">
            <p className="sectionEyebrow">{subheading}</p>
            <h2 className="sectionTitle">{heading}</h2>
          </div>
          <span className="sectionRule" aria-hidden="true" />
        </div>
        <div className="galleryGrid">
          {items.map((item) => (
            <div key={item.photoIndex} className={`galleryCell galleryCell--${item.photoIndex}`}>
              <div className="galleryPhotoFrame">
                <div className="galleryPhotoInner">
                  <img
                    alt={item.caption || `ギャラリー写真 ${item.photoIndex}`}
                    className="galleryPhotoImage"
                    src={`/assets/gallery-photo-${item.photoIndex}.png`}
                  />
                  <div className="galleryPhotoOverlay">
                    <span className="galleryPhotoMark" aria-hidden="true">✿</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
