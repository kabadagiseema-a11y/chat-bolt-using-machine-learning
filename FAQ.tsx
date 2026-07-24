"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "What is ChatBolt?", a: "ChatBolt is a next-generation AI assistant that helps individuals and teams automate workflows, write code, analyze data, and generate content at unprecedented speeds." },
  { q: "How secure is my data?", a: "We employ enterprise-grade encryption (AES-256) at rest and in transit. Your data is never used to train our base models without explicit consent." },
  { q: "Which AI models are supported?", a: "ChatBolt utilizes a proprietary blend of cutting-edge foundational models, optimized specifically for low latency and high reasoning capabilities." },
  { q: "Is there a free plan?", a: "Yes, our Starter plan is completely free and allows you to explore the basic chat functionalities with a generous monthly message limit." },
  { q: "Can I integrate the API?", a: "Absolutely. Our Pro and Enterprise plans include access to our REST API and SDKs for Python, Node.js, and Go." },
  { q: "How do I contact support?", a: "You can reach our support team 24/7 via the Help Center or by emailing support@chatbolt.ai. Enterprise customers get a dedicated Slack channel." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-surface/10 border-t border-border/30">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-text">Everything you need to know about the product and billing.</p>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className="border border-border/50 rounded-2xl overflow-hidden bg-surface/20"
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-medium text-lg text-white/90">{faq.q}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-muted-text transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-5 pt-0 text-muted-text leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
