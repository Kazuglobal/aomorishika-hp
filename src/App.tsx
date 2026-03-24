import { FloatingLeaves } from "./components/FloatingLeaves";
import { FallingLeaves } from "./components/FallingLeaves";
import { AccessPanel } from "./components/AccessPanel";
import { HeroPanel } from "./components/HeroPanel";
import { IntroPanel } from "./components/IntroPanel";
import { SeasonMessagePanel } from "./components/SeasonMessagePanel";
import { TopBar } from "./components/TopBar";
import { GalleryPanel } from "./components/GalleryPanel";
import { RsvpPanel } from "./components/RsvpPanel";
import { FaqPanel } from "./components/FaqPanel";
import { eventPageContent } from "./data/eventPageContent";

export default function App() {
  return (
    <main className="posterShell">
      <FallingLeaves />
      <FloatingLeaves />
      <TopBar label={eventPageContent.brand.topLabel} />
      <div className="mainStack">
        <div className="sectionHero">
          <HeroPanel
            assets={eventPageContent.assets}
            brand={eventPageContent.brand}
            event={eventPageContent.event}
          />
        </div>
        <div className="sectionSeason">
          <SeasonMessagePanel
            event={eventPageContent.event}
            message={eventPageContent.message}
          />
          <IntroPanel intro={eventPageContent.intro} />
        </div>
        <div className="sectionAccess">
          <AccessPanel access={eventPageContent.access} />
        </div>
      </div>

      <GalleryPanel
        heading={eventPageContent.gallery.heading}
        subheading={eventPageContent.gallery.subheading}
        items={[...eventPageContent.gallery.items]}
      />

      <FaqPanel items={eventPageContent.faq} />

      <RsvpPanel
        links={eventPageContent.links}
        rsvp={eventPageContent.rsvp}
        event={eventPageContent.event}
      />

      <footer className="siteFooter">
        <p className="siteFooterText">
          © {eventPageContent.event.dateYear} {eventPageContent.brand.japaneseName} {eventPageContent.brand.subheading}
        </p>
      </footer>
    </main>
  );
}
