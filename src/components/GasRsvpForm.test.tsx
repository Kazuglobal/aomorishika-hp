import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GasRsvpForm } from "./GasRsvpForm";

describe("GasRsvpForm", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("submits required fields with JSON headers and anti-spam metadata", async () => {
    vi.spyOn(Date, "now").mockReturnValue(10_000);
    const fetchMock = vi.fn().mockResolvedValue({
      json: async () => ({ success: true }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(
      <GasRsvpForm
        gasUrl="https://example.com/form"
        title="出欠フォーム"
      />,
    );

    fireEvent.change(screen.getByLabelText(/ご芳名/), {
      target: { value: "山田 太郎" },
    });
    fireEvent.click(screen.getByRole("radio", { name: "します" }));
    fireEvent.change(screen.getByLabelText(/郵便番号/), {
      target: { value: "123-4567" },
    });
    fireEvent.change(screen.getByLabelText(/^住所/), {
      target: { value: "茨城県古河市中央町1832" },
    });
    fireEvent.click(screen.getByRole("checkbox", { name: /個人情報の取り扱いに同意します/i }));
    fireEvent.click(screen.getByRole("button", { name: "この内容で送信する" }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));

    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe("https://example.com/form");
    expect(options).toMatchObject({
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    const body = JSON.parse(String(options.body));
    expect(body).toMatchObject({
      name: "山田 太郎",
      attendance: "します",
      postalCode: "123-4567",
      address: "茨城県古河市中央町1832",
      privacyConsent: true,
      website: "",
      submittedAt: 10_000,
    });

    await waitFor(() => {
      expect(screen.getByText("送信が完了しました")).toBeInTheDocument();
    });
  });
});
