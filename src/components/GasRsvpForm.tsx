import { useState } from "react";

const ERA_OPTIONS = ["昭", "平", "令"] as const;
const COURSE_OPTIONS = ["普", "商", "流", "会", "情"] as const;
const ATTENDANCE_OPTIONS = ["します", "できません"] as const;
const GUEST_FIELDS = [
  { number: 1, nameKey: "guest1Name", eraKey: "guest1Era", yearKey: "guest1Year" },
  { number: 2, nameKey: "guest2Name", eraKey: "guest2Era", yearKey: "guest2Year" },
] as const;

type EraOption = (typeof ERA_OPTIONS)[number];
type CourseOption = (typeof COURSE_OPTIONS)[number];
type AttendanceOption = (typeof ATTENDANCE_OPTIONS)[number];

type FormState = {
  name: string;
  graduationEra: EraOption | "";
  graduationYear: string;
  graduationRound: string;
  graduationCourse: CourseOption | "";
  attendance: AttendanceOption | "";
  postalCode: string;
  address: string;
  addressChanged: boolean;
  comment: string;
  guest1Name: string;
  guest1Era: EraOption | "";
  guest1Year: string;
  guest2Name: string;
  guest2Era: EraOption | "";
  guest2Year: string;
  privacyConsent: boolean;
  website: string;
};

type SubmitStatus = "idle" | "sending" | "success" | "error";

type Props = {
  gasUrl: string;
  title: string;
};

type SectionIconKind = "profile" | "home" | "comment" | "guest" | "shield";

function SectionIcon({ kind }: { kind: SectionIconKind }) {
  const paths: Record<SectionIconKind, React.ReactNode> = {
    profile: (
      <>
        <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" />
        <path d="M4 20a8 8 0 0 1 16 0" />
      </>
    ),
    home: (
      <>
        <path d="m4 11 8-6 8 6" />
        <path d="M6 10.5V20h12v-9.5" />
      </>
    ),
    comment: (
      <>
        <path d="M5 6h14v10H9l-4 4V6Z" />
      </>
    ),
    guest: (
      <>
        <path d="M8 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3Z" />
        <path d="M16 13a3 3 0 1 0-3-3 3 3 0 0 0 3 3Z" />
        <path d="M2.5 20a6 6 0 0 1 11 0" />
        <path d="M13.5 20a6 6 0 0 1 8 0" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 5 6v6c0 4.5 2.6 7.4 7 9 4.4-1.6 7-4.5 7-9V6l-7-3Z" />
      </>
    ),
  };

  return (
    <span className="gasFormSectionIcon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        {paths[kind]}
      </svg>
    </span>
  );
}

type EraSelectorProps = {
  name: string;
  selected: EraOption | "";
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

function EraSelector({ name, selected, onChange }: EraSelectorProps) {
  return (
    <div className="gasFormMiniChoices">
      {ERA_OPTIONS.map((option) => (
        <label key={`${name}-${option}`} className="gasFormMiniChoice">
          <input
            checked={selected === option}
            className="gasFormMiniChoiceInput"
            name={name}
            onChange={onChange}
            type="radio"
            value={option}
          />
          <span className="gasFormMiniChoiceMark" aria-hidden="true" />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
}

export function GasRsvpForm({ gasUrl, title }: Props) {
  const [formOpenedAt] = useState(() => Date.now());
  const [form, setForm] = useState<FormState>({
    name: "",
    graduationEra: "",
    graduationYear: "",
    graduationRound: "",
    graduationCourse: "",
    attendance: "",
    postalCode: "",
    address: "",
    addressChanged: false,
    comment: "",
    guest1Name: "",
    guest1Era: "",
    guest1Year: "",
    guest2Name: "",
    guest2Era: "",
    guest2Year: "",
    privacyConsent: false,
    website: "",
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, type, value } = e.target;
    const nextValue = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setForm((prev) => ({ ...prev, [name]: nextValue }));
  };

  const validateForm = () => {
    if (!form.name.trim()) return "ご芳名を入力してください。";
    if (!form.attendance) return "総会への出欠を選択してください。";
    if (!form.postalCode.trim()) return "郵便番号を入力してください。";
    if (!form.address.trim()) return "住所を入力してください。";
    if (!form.privacyConsent) return "個人情報の取り扱いへの同意が必要です。";
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const validationError = validateForm();
    if (validationError) {
      setStatus("error");
      setErrorMsg(validationError);
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch(gasUrl, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          submittedAt: formOpenedAt,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
      } else {
        throw new Error(json.message || "送信に失敗しました");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "送信に失敗しました");
    }
  };

  if (status === "success") {
    return (
      <div className="gasFormSuccess">
        <span className="gasFormSuccessIcon" aria-hidden="true">✓</span>
        <p className="gasFormSuccessTitle">送信が完了しました</p>
        <p className="gasFormSuccessBody">
          ご回答ありがとうございました。
          <br />
          幹事よりのご案内をお待ちください。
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
        <input
          autoComplete="off"
          aria-hidden="true"
          className="gasFormHoney"
          name="website"
          onChange={handleChange}
          tabIndex={-1}
          type="text"
          value={form.website}
        />
        <input
          name="submittedAt"
          type="hidden"
          value={String(formOpenedAt)}
        />
        <section className="gasFormSection gasFormSection--green">
          <div className="gasFormSectionBar" aria-hidden="true" />
          <div className="gasFormSectionInner">
            <div className="gasFormSectionHeading">
              <SectionIcon kind="profile" />
              <div>
                <h3 className="gasFormSectionTitle">基本情報</h3>
                <span className="gasFormSectionLine" aria-hidden="true" />
              </div>
            </div>

            <div className="gasFormField">
              <label className="gasFormLabel" htmlFor="gas-name">
                ご芳名
                <span className="gasFormRequired" aria-label="必須">*</span>
              </label>
              <input
                className="gasFormInput"
                id="gas-name"
                autoComplete="name"
                maxLength={80}
                name="name"
                onChange={handleChange}
                placeholder="ご芳名"
                type="text"
                value={form.name}
              />
            </div>

            <div className="gasFormCompositeCard">
              <div className="gasFormField gasFormField--compact">
                <label className="gasFormLabel" htmlFor="gas-graduation-year">
                  卒業年月・学科
                </label>
                <div className="gasFormGraduateBox">
                  <div className="gasFormGraduateLine">
                    <span className="gasFormInlineText">（</span>
                    <EraSelector
                      name="graduationEra"
                      onChange={handleChange}
                      selected={form.graduationEra}
                    />
                    <input
                      className="gasFormInput gasFormInput--year"
                      id="gas-graduation-year"
                      inputMode="numeric"
                      maxLength={4}
                      name="graduationYear"
                      onChange={handleChange}
                      placeholder=""
                      type="text"
                      value={form.graduationYear}
                    />
                    <span className="gasFormInlineText">年3月卒 / 高校 第</span>
                    <input
                      className="gasFormInput gasFormInput--round"
                      inputMode="numeric"
                      maxLength={3}
                      name="graduationRound"
                      onChange={handleChange}
                      placeholder=""
                      type="text"
                      value={form.graduationRound}
                    />
                    <span className="gasFormInlineText">回</span>
                  </div>

                  <div className="gasFormGraduateLine gasFormGraduateLine--courses">
                    <span className="gasFormInlineText">（</span>
                    <div className="gasFormMiniChoices gasFormMiniChoices--courses">
                      {COURSE_OPTIONS.map((option) => (
                        <label key={option} className="gasFormMiniChoice">
                          <input
                            checked={form.graduationCourse === option}
                            className="gasFormMiniChoiceInput"
                            name="graduationCourse"
                            onChange={handleChange}
                            type="radio"
                            value={option}
                          />
                          <span className="gasFormMiniChoiceMark" aria-hidden="true" />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                    <span className="gasFormInlineText">）</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="gasFormField">
              <span className="gasFormLabel">
                総会に出席
                <span className="gasFormRequired" aria-label="必須">*</span>
              </span>
              <div className="gasFormAttendanceGrid">
                {ATTENDANCE_OPTIONS.map((option) => {
                  const isSelected = form.attendance === option;
                  const modifier = option === "します" ? "attend" : "absent";
                  return (
                    <label
                      key={option}
                      className={`gasFormAttendanceChoice gasFormAttendanceChoice--${modifier}${isSelected ? " gasFormAttendanceChoice--selected" : ""}`}
                    >
                      <input
                        checked={isSelected}
                        className="gasFormAttendanceInput"
                        name="attendance"
                        onChange={handleChange}
                        type="radio"
                        value={option}
                      />
                      <span className="gasFormAttendanceMark" aria-hidden="true" />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="gasFormSection gasFormSection--blue">
          <div className="gasFormSectionBar" aria-hidden="true" />
          <div className="gasFormSectionInner">
            <div className="gasFormSectionHeading">
              <SectionIcon kind="home" />
              <div>
                <h3 className="gasFormSectionTitle">ご住所</h3>
                <span className="gasFormSectionLine" aria-hidden="true" />
              </div>
            </div>

            <div className="gasFormField gasFormField--narrow">
              <label className="gasFormLabel" htmlFor="gas-postal-code">
                郵便番号
                <span className="gasFormRequired" aria-label="必須">*</span>
              </label>
              <input
                className="gasFormInput"
                id="gas-postal-code"
                autoComplete="postal-code"
                inputMode="numeric"
                maxLength={8}
                name="postalCode"
                onChange={handleChange}
                pattern="[0-9]{3}-?[0-9]{4}"
                placeholder="〒"
                type="text"
                value={form.postalCode}
              />
            </div>

            <div className="gasFormField">
              <label className="gasFormLabel" htmlFor="gas-address">
                住所
                <span className="gasFormRequired" aria-label="必須">*</span>
              </label>
              <input
                className="gasFormInput"
                id="gas-address"
                autoComplete="street-address"
                maxLength={200}
                name="address"
                onChange={handleChange}
                placeholder="ご住所"
                type="text"
                value={form.address}
              />
            </div>

            <label className="gasFormNoticeCheck">
              <input
                checked={form.addressChanged}
                className="gasFormNoticeCheckInput"
                name="addressChanged"
                onChange={handleChange}
                type="checkbox"
              />
              <span className="gasFormNoticeCheckBox" aria-hidden="true" />
              <span>【お名前・ご住所を変更された方のみ○印を】</span>
            </label>
          </div>
        </section>

        <section className="gasFormSection gasFormSection--violet">
          <div className="gasFormSectionBar" aria-hidden="true" />
          <div className="gasFormSectionInner">
            <div className="gasFormSectionHeading">
              <SectionIcon kind="comment" />
              <div>
                <h3 className="gasFormSectionTitle">コメント</h3>
                <span className="gasFormSectionLine" aria-hidden="true" />
              </div>
            </div>

            <div className="gasFormField">
              <label className="gasFormLabel" htmlFor="gas-comment">
                ◎旧姓・旧住所、ご意見等ございましたら
              </label>
              <textarea
                className="gasFormTextarea"
                id="gas-comment"
                maxLength={1000}
                name="comment"
                onChange={handleChange}
                rows={4}
                value={form.comment}
              />
            </div>
          </div>
        </section>

        <section className="gasFormSection gasFormSection--orange">
          <div className="gasFormSectionBar" aria-hidden="true" />
          <div className="gasFormSectionInner">
            <div className="gasFormSectionHeading">
              <SectionIcon kind="guest" />
              <div>
                <h3 className="gasFormSectionTitle">ゲスト情報</h3>
                <span className="gasFormSectionLine" aria-hidden="true" />
              </div>
            </div>

            <div className="gasFormGuestNotice">
              ＊同窓会総会には会員（卒業生）どなたでも出席できます。希望する同窓生がおられましたら、お誘いご記入下さい。
            </div>

            {GUEST_FIELDS.map(({ number, nameKey, eraKey, yearKey }) => {
              return (
                <div key={number} className="gasFormGuestCard">
                  <p className="gasFormGuestTitle">ゲスト {number}</p>
                  <div className="gasFormField">
                    <label className="gasFormLabel" htmlFor={`gas-${nameKey}`}>
                      氏名
                    </label>
                    <input
                      className="gasFormInput"
                      id={`gas-${nameKey}`}
                      maxLength={80}
                      name={nameKey}
                      onChange={handleChange}
                      placeholder="氏名"
                      type="text"
                      value={form[nameKey]}
                    />
                  </div>

                  <div className="gasFormGuestGraduate">
                    <span className="gasFormInlineText">（</span>
                    <EraSelector
                      name={eraKey}
                      onChange={handleChange}
                      selected={form[eraKey]}
                    />
                    <input
                      className="gasFormInput gasFormInput--year"
                      inputMode="numeric"
                      maxLength={4}
                      name={yearKey}
                      onChange={handleChange}
                      type="text"
                      value={form[yearKey]}
                    />
                    <span className="gasFormInlineText">年3月卒）</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="gasFormSection gasFormSection--green">
          <div className="gasFormSectionBar" aria-hidden="true" />
          <div className="gasFormSectionInner">
            <div className="gasFormSectionHeading">
              <SectionIcon kind="shield" />
              <div>
                <h3 className="gasFormSectionTitle">個人情報の取り扱いについて</h3>
                <span className="gasFormSectionLine" aria-hidden="true" />
              </div>
            </div>

            <div className="gasFormPrivacyText">
              <p>当同窓会では、ご記入いただいた個人情報を以下の目的で利用いたします：</p>
              <ul>
                <li>同窓会総会および関連イベントの運営</li>
                <li>同窓会名簿の作成・更新</li>
                <li>同窓会に関するお知らせの送付</li>
              </ul>
              <p>
                ご提供いただいた個人情報は、法令に基づく場合を除き、上記の目的以外には使用せず、適切に管理いたします。個人情報の取り扱いに関するお問い合わせは、同窓会事務局までご連絡ください。
              </p>
            </div>

            <label className="gasFormConsentCard">
              <input
                checked={form.privacyConsent}
                className="gasFormConsentInput"
                name="privacyConsent"
                onChange={handleChange}
                type="checkbox"
              />
              <span className="gasFormConsentBox" aria-hidden="true" />
              <span>
                個人情報の取り扱いに同意します
                <small>上記の個人情報の取り扱いについて確認し、同意します。</small>
              </span>
            </label>
          </div>
        </section>

        {status === "error" && (
          <p className="gasFormError" role="alert">
            {errorMsg || "送信に失敗しました。時間をおいて再度お試しください。"}
          </p>
        )}

        <button
          className="gasFormSubmit"
          disabled={status === "sending"}
          type="submit"
        >
          {status === "sending" ? "送信中..." : "この内容で送信する"}
        </button>
      </form>
    </div>
  );
}
