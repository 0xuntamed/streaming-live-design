"use client";

import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How do I set my rate?",
    answer: "",
  },
  {
    question: "What are the fees?",
    answer: "We take a flat 10% commission on all earnings. No hidden charges, no platform fees, and no withdrawal costs for payouts over $100.",
  },
  {
    question: "Is it globally available?",
    answer: "",
  },
  {
    question: "Can I still stream on YouTube?",
    answer: "",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(1);

  return (
    <section className="section-space bg-white">
      <div className="page-shell section-stack">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="text-3xl font-bold mb-4">Common Questions</h2>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto w-full max-w-4xl space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div
                className={`cursor-pointer rounded-2xl p-6 transition-colors ${openIndex === index
                    ? "bg-surface-container-low border border-primary-container/10"
                    : "bg-white hover:bg-surface-container-high"
                  }`}
                onClick={() => setOpenIndex(index)}
              >
                <div className="flex justify-between items-center">
                  <span
                    className={`text-xl font-semibold ${openIndex === index ? "text-primary-container" : ""
                      }`}
                  >
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <Minus className="text-primary-container w-5 h-5" />
                  ) : (
                    <Plus className="w-5 h-5" />
                  )}
                </div>
                {openIndex === index && faq.answer && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 text-base text-secondary"
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
