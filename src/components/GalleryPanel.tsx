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
                  <div className="galleryPhotoOverlay">
                    <span className="galleryPhotoMark" aria-hidden="true">✿</span>
                  </div>
                </div>
              </div>
              <div className="galleryCellMeta">
                <p className="galleryCaption">{item.caption}</p>
                <span className="galleryYear">{item.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
