import { useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqPanelProps = {
  items: readonly FaqItem[];
};

export function FaqPanel({ items }: FaqPanelProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="faqSection" aria-label="よくあるご質問">
      <div className="faqInner">
        <div className="sectionHeader">
          <span className="sectionRule" aria-hidden="true" />
          <div className="sectionHeaderText">
            <p className="sectionEyebrow">FAQ</p>
            <h2 className="sectionTitle">よくあるご質問</h2>
          </div>
          <span className="sectionRule" aria-hidden="true" />
        </div>
        <div className="faqList">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} className={`faqItem${isOpen ? " faqItem--open" : ""}`}>
                <button
                  className="faqQuestion"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                >
                  <span className="faqQMark" aria-hidden="true">Q</span>
                  <span className="faqQuestionText">{item.question}</span>
                  <span className="faqChevron" aria-hidden="true">
                    {isOpen ? "▲" : "▼"}
                  </span>
                </button>
                <div
                  className="faqAnswer"
                  hidden={!isOpen}
                  role="region"
                >
                  <span className="faqAMark" aria-hidden="true">A</span>
                  <p className="faqAnswerText">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
