import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "What areas do you serve?", a: "We currently serve all major cities and surrounding areas. Contact us to check if your location is covered." },
  { q: "Do you provide free estimates?", a: "Yes! We offer free site visits and detailed written estimates before any work begins. No obligation." },
  { q: "Are your electricians licensed?", a: "Absolutely. All our electricians are government-licensed and certified with years of professional experience." },
  { q: "What is the warranty on solar panels?", a: "We provide a 25-year performance warranty on solar panels and 5-year warranty on installation work." },
  { q: "How long does a typical project take?", a: "It depends on project size. Small electrical work takes 1-3 days, solar installation 3-7 days, and construction varies based on scope." },
  { q: "Do you handle government approvals?", a: "Yes, we assist with all necessary permits, approvals, and net metering applications for solar projects." },
];

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section-padding bg-card">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-3xl text-foreground mb-2">Frequently Asked</h2>
        <div className="w-12 h-1 bg-primary rounded-full mb-6" />
      </motion.div>

      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl bg-background overflow-hidden"
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <span className="text-sm font-medium text-foreground pr-4">{faq.q}</span>
              <ChevronDown
                className={`w-4 h-4 text-primary shrink-0 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${open === i ? "max-h-40 pb-4 px-4" : "max-h-0"}`}
            >
              <p className="text-muted-foreground text-xs leading-relaxed">{faq.a}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
