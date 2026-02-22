import { motion } from "framer-motion";
import { PhoneCall, ClipboardList, HardHat, CheckCheck } from "lucide-react";

const steps = [
  { icon: PhoneCall, title: "Contact Us", desc: "Call or WhatsApp us to discuss your requirements" },
  { icon: ClipboardList, title: "Get Free Quote", desc: "We visit your site and provide a detailed estimate" },
  { icon: HardHat, title: "Work Begins", desc: "Our team starts work with quality materials on schedule" },
  { icon: CheckCheck, title: "Project Handover", desc: "Final inspection, cleanup & handover with warranty" },
];

const ProcessSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-3xl text-secondary-foreground mb-2">How It Works</h2>
        <div className="w-12 h-1 bg-primary rounded-full mb-6" />
      </motion.div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-primary/30" />

        <div className="space-y-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex gap-4 items-start relative"
            >
              <div className="relative z-10 w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                <step.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="pb-2">
                <span className="text-xs text-primary font-semibold">Step {i + 1}</span>
                <h3 className="font-display text-xl text-secondary-foreground">{step.title}</h3>
                <p className="text-muted text-xs leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
