import { describe, expect, it } from "vitest";
import { eventPageContent } from "./eventPageContent";

describe("eventPageContent", () => {
  it("contains the brand section with representative keys", () => {
    expect(eventPageContent.brand).toMatchObject({
      topLabel: expect.any(String),
      japaneseName: expect.any(String),
      englishName: expect.any(String),
      subheading: expect.any(String),
    });
  });

  it("contains the event section with representative keys", () => {
    expect(eventPageContent.event).toMatchObject({
      eyebrow: expect.any(String),
      title: expect.any(String),
      dateYear: expect.any(String),
      date: expect.any(String),
      weekday: expect.any(String),
      time: expect.any(String),
      venue: expect.any(String),
    });
  });

  it("contains the intro, message, access, links, and assets sections", () => {
    expect(eventPageContent.intro).toMatchObject({
      body: expect.any(String),
      socialLabel: expect.any(String),
      socialUrl: expect.any(String),
    });

    expect(eventPageContent.message).toMatchObject({
      heading: expect.any(String),
      body: expect.any(String),
    });

    expect(eventPageContent.access).toMatchObject({
      mapEmbedUrl: expect.any(String),
      venueLabel: expect.any(String),
      address: expect.any(String),
      phone: expect.any(String),
      parking: expect.any(String),
    });

    expect(eventPageContent.links).toMatchObject({
      label: expect.any(String),
      embedUrl: expect.any(String),
      iframeTitle: expect.any(String),
    });

    expect(eventPageContent.assets).toMatchObject({
      logo: expect.any(String),
      heroIllustration: expect.any(String),
    });
    expect(eventPageContent.assets.leafImages.length).toBeGreaterThan(0);
  });
});
