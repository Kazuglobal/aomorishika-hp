import { useState } from "react";

type FormState = {
  name: string;
  graduationYear: string;
  attendance: "出席" | "欠席" | "";
  email: string;
  message: string;
};

type SubmitStatus = "idle" | "sending" | "success" | "error";

type Props = {
  gasUrl: string;
  title: string;
};

export function GasRsvpForm({ gasUrl, title }: Props) {
  const [form, setForm] = useState<FormState>({
    name: "",
    graduationYear: "",
    attendance: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch(gasUrl, {
        method: "POST",
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
      } else {
        throw new Error(json.message || "エラーが発生しました");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "送信に失敗しました"
      );
    }
  };

  if (status === "success") {
    return (
      <div className="gasFormSuccess">
        <span className="gasFormSuccessIcon" aria-hidden="true">✓</span>
        <p className="gasFormSuccessTitle">ご回答ありがとうございます</p>
        <p className="gasFormSuccessBody">
          出欠のご連絡を受け付けました。<br />
          当日のご参加をお待ちしております。
        </p>
      </div>
    );
  }

  return (
    <div className="gasFormWrap">
      <div className="gasFormHeader">
        <p className="gasFormHeaderTitle">{title}</p>
      </div>

      <form className="gasForm" onSubmit={handleSubmit} noValidate>
        {/* お名前 */}
        <div className="gasFormRow">
          <label className="gasFormLabel" htmlFor="gas-name">
            お名前
            <span className="gasFormRequired" aria-label="必須">*</span>
          </label>
          <input
            className="gasFormInput"
            id="gas-name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="例：山田 花子"
          />
        </div>

        {/* 卒業期 */}
        <div className="gasFormRow">
          <label className="gasFormLabel" htmlFor="gas-graduationYear">
            卒業期
            <span className="gasFormRequired" aria-label="必須">*</span>
          </label>
          <input
            className="gasFormInput"
            id="gas-graduationYear"
            name="graduationYear"
            type="text"
            required
            value={form.graduationYear}
            onChange={handleChange}
            placeholder="例：第3期・1995年卒"
          />
        </div>

        {/* ご出欠 */}
        <div className="gasFormRow">
          <fieldset className="gasFormFieldset">
            <legend className="gasFormLabel">
              ご出欠
              <span className="gasFormRequired" aria-label="必須">*</span>
            </legend>
            <div className="gasFormRadioGroup">
              {(["出席", "欠席"] as const).map((val) => (
                <label
                  key={val}
                  className={`gasFormRadioLabel${form.attendance === val ? " gasFormRadioLabel--selected" : ""}`}
                >
                  <input
                    className="gasFormRadio"
                    type="radio"
                    name="attendance"
                    value={val}
                    checked={form.attendance === val}
                    onChange={handleChange}
                    required
                  />
                  <span
                    className={`gasFormRadioMark gasFormRadioMark--${val === "出席" ? "attend" : "absent"}`}
                    aria-hidden="true"
                  />
                  {val}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {/* メールアドレス */}
        <div className="gasFormRow">
          <label className="gasFormLabel" htmlFor="gas-email">
            メールアドレス
            <span className="gasFormRequired" aria-label="必須">*</span>
          </label>
          <input
            className="gasFormInput"
            id="gas-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="example@email.com"
          />
        </div>

        {/* メッセージ */}
        <div className="gasFormRow">
          <label className="gasFormLabel" htmlFor="gas-message">
            メッセージ・近況報告
            <span className="gasFormOptional">（任意）</span>
          </label>
          <textarea
            className="gasFormTextarea"
            id="gas-message"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            placeholder="幹事へのメッセージや近況などお気軽にどうぞ"
          />
        </div>

        {status === "error" && (
          <p className="gasFormError" role="alert">
            {errorMsg || "送信に失敗しました。しばらくしてから再度お試しください。"}
          </p>
        )}

        <button
          className="gasFormSubmit"
          type="submit"
          disabled={status === "sending"}
        >
          {status === "sending" ? "送信中…" : "回答を送信する"}
        </button>
      </form>
    </div>
  );
}
