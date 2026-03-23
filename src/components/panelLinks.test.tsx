import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../App";
import { eventPageContent } from "../data/eventPageContent";

describe("interactive links", () => {
  it("renders accessible social, map, and attendance form links", () => {
    render(<App />);

    const expectedMapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(eventPageContent.access.address)}`;

    expect(
      screen.getByRole("link", { name: /マップで開く/i }),
    ).toHaveAttribute("href", expectedMapHref);
    expect(
      screen.getByRole("link", { name: /学校公式サイト/i }),
    ).toHaveAttribute("href", eventPageContent.intro.socialUrl);
    expect(screen.getByTitle(eventPageContent.links.iframeTitle)).toHaveAttribute(
      "src",
      eventPageContent.links.embedUrl,
    );
  });
});
