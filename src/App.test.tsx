import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("renders the major poster sections", () => {
    render(<App />);

    expect(screen.getByRole("banner")).toHaveTextContent("AOMORI DENTAL ALUMNI");
    expect(
      screen.getByRole("heading", { level: 1, name: "青森歯科医療専門学校" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "同窓会総会記念パーティー",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "再会を祝うひととき",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("開催場所")).toBeInTheDocument();
    expect(screen.getByText("出欠フォーム")).toBeInTheDocument();
  });
});
