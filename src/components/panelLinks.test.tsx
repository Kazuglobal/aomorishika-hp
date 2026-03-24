import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../App";
import { eventPageContent } from "../data/eventPageContent";

describe("interactive links", () => {
  it("renders accessible social, map, and attendance form links", () => {
    render(<App />);

    const expectedMapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(eventPageContent.access.address)}`;

    expect(
      screen.getByRole("link", { name: /Googleマップで開く/i }),
    ).toHaveAttribute("href", expectedMapHref);
    expect(
      screen.getByRole("link", { name: /会場アクセスを見る/i }),
    ).toHaveAttribute("href", eventPageContent.intro.socialUrl);
    expect(
      screen.getByText(eventPageContent.links.iframeTitle),
    ).toBeDefined();
  });
});
