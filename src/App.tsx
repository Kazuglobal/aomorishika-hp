import { FloatingLeaves } from "./components/FloatingLeaves";
import { AccessPanel } from "./components/AccessPanel";
import { HeroPanel } from "./components/HeroPanel";
import { IntroPanel } from "./components/IntroPanel";
import { QrPanel } from "./components/QrPanel";
import { SeasonMessagePanel } from "./components/SeasonMessagePanel";
import { TopBar } from "./components/TopBar";
import { eventPageContent } from "./data/eventPageContent";

export default function App() {
  return (
    <main className="posterShell">
      <FloatingLeaves />
      <TopBar label={eventPageContent.brand.topLabel} />
      <section className="posterGrid" aria-label="同窓会総会記念パーティーの案内">
        <div className="posterColumn posterColumnLeft">
          <HeroPanel
            assets={eventPageContent.assets}
            brand={eventPageContent.brand}
            event={eventPageContent.event}
          />
          <IntroPanel intro={eventPageContent.intro} />
        </div>
        <div className="posterColumn posterColumnCenter">
          <SeasonMessagePanel
            event={eventPageContent.event}
            message={eventPageContent.message}
          />
        </div>
        <div className="posterColumn posterColumnRight">
          <AccessPanel access={eventPageContent.access} />
          <QrPanel links={eventPageContent.links} />
        </div>
      </section>
    </main>
  );
}
