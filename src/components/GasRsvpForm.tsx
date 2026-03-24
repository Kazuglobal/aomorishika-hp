import { useState } from "react";

const GRADUATION_YEARS = [
  "第1回（昭和50年3月卒業）",
  "第2回（昭和51年3月卒業）",
  "第3回（昭和52年3月卒業）",
  "第4回（昭和53年3月卒業）",
  "第5回（昭和54年3月卒業）",
  "第6回（昭和55年3月卒業）",
  "第7回（昭和56年3月卒業）",
  "第8回（昭和57年3月卒業）",
  "第9回（昭和58年3月卒業）",
  "第10回（昭和59年3月卒業）",
  "第11回（昭和60年3月卒業）",
  "第12回（昭和61年3月卒業）",
  "第13回（昭和62年3月卒業）",
  "第14回（昭和63年3月卒業）",
  "第15回（平成元年3月卒業）",
  "第16回（平成2年3月卒業）",
  "第17回（平成3年3月卒業）",
  "第18回（平成4年3月卒業）",
  "第19回（平成5年3月卒業）",
  "第20回（平成6年3月卒業）",
  "第21回（平成7年3月卒業）",
  "第22回（平成8年3月卒業）",
  "第23回（平成9年3月卒業）",
  "第24回（平成10年3月卒業）",
  "第25回（平成11年3月卒業）",
  "第26回（平成12年3月卒業）",
  "第27回（平成13年3月卒業）",
  "第28回（平成14年3月卒業）",
  "第29回（平成15年3月卒業）",
  "第30回（平成16年3月卒業）",
  "第31回（平成17年3月卒業）",
  "第32回（平成18年3月卒業）",
  "第33回（平成19年3月卒業）",
  "第34回（平成20年3月卒業）",
  "第35回（平成21年3月卒業）",
  "第36回（平成22年3月卒業）",
  "第37回（平成23年3月卒業）",
  "第38回（平成25年3月卒業）",
  "第39回（平成26年3月卒業）",
  "第40回（平成27年3月卒業）",
  "第41回（平成28年3月卒業）",
  "第42回（平成29年3月卒業）",
  "第43回（平成30年3月卒業）",
  "第44回（平成31年3月卒業）",
  "第45回（令和2年3月卒業）",
  "第46回（令和3年3月卒業）",
  "第47回（令和4年3月卒業）",
  "第48回（令和5年3月卒業）",
  "第49回（令和6年3月卒業）",
  "第50回（令和7年3月卒業）",
  "第51回（令和8年3月卒業）",
] as const;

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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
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

        {/* 卒業期（選択式） */}
        <div className="gasFormRow">
          <label className="gasFormLabel" htmlFor="gas-graduationYear">
            卒業期
            <span className="gasFormRequired" aria-label="必須">*</span>
          </label>
          <select
            className="gasFormSelect"
            id="gas-graduationYear"
            name="graduationYear"
            required
            value={form.graduationYear}
            onChange={handleChange}
          >
            <option value="">選択してください</option>
            {GRADUATION_YEARS.map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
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
