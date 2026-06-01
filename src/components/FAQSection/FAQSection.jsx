import { useState } from "react";
import { Plus, Minus } from "lucide-react";

import "./FAQSection.css";

const FAQSection = () => {

  const [active, setActive] = useState(null);

  const faqData = [
    {
      question: "Do beginners join yoga classes?",
      answer:
        "Yes, our yoga classes are beginner friendly and suitable for all age groups.",
    },

    {
      question: "Do you provide online yoga sessions?",
      answer:
        "Yes, we provide live online yoga and meditation classes.",
    },

    {
      question: "What should I bring for yoga class?",
      answer:
        "You can bring a yoga mat, water bottle and comfortable clothing.",
    },

    {
      question: "How many classes per week?",
      answer:
        "We recommend attending at least 3 to 5 classes per week.",
    },
  ];

  const toggleFAQ = (index) => {

    if (active === index) {
      setActive(null);
    } else {
      setActive(index);
    }

  };

  return (

    <section className="faq-section">

      <div className="faq-top">

        <p className="section-tag">
          FAQ
        </p>

        <h1>
          Frequently Asked Questions
        </h1>

      </div>

      <div className="faq-container">

        {
          faqData.map((item, index) => (

            <div
              className="faq-card"
              key={index}
            >

              <div
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >

                <h3>
                  {item.question}
                </h3>

                <span>

                  {
                    active === index
                    ? <Minus />
                    : <Plus />
                  }

                </span>

              </div>

              {
                active === index && (

                  <div className="faq-answer">

                    <p>
                      {item.answer}
                    </p>

                  </div>

                )
              }

            </div>

          ))
        }

      </div>

    </section>

  );
};

export default FAQSection;