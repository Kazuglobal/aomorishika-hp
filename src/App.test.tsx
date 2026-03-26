import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("renders the major poster sections", () => {
    render(<App />);

    expect(screen.getByRole("banner")).toHaveTextContent("KOGA DAIICHI ALUMNI");
    expect(
      screen.getByRole("heading", { level: 1, name: "茨城県立古河第一高等学校" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /定期総会・新幹事歓迎会/,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "次第とお願い",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Googleマップで開く")).toBeInTheDocument();
    expect(screen.getByText("出欠のご連絡")).toBeInTheDocument();
  });
});
