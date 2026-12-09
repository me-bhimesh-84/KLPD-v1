import { useState } from "react";
import { faqs } from "../data/event";

export default function FaqAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {faqs.map((faq, index) => {
        const expanded = open === index;
        return (
          <div className={`faq-item ${expanded ? "is-open" : ""}`} key={faq.question}>
            <h3>
              <button
                aria-expanded={expanded}
                aria-controls={`faq-panel-${index}`}
                onClick={() => setOpen(expanded ? -1 : index)}
              >
                <span className="mono">0{index + 1}</span>
                <span>{faq.question}</span>
                <span className="faq-item__icon" aria-hidden="true">
                  {expanded ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div id={`faq-panel-${index}`} className="faq-item__panel" hidden={!expanded}>
              <p>{faq.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
