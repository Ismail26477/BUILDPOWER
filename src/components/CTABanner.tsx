import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";

const CTABanner = () => {
  return (
    <section className="section-padding bg-primary">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="font-display text-3xl text-primary-foreground mb-2">
          Ready To Start Your Project?
        </h2>
        <p className="text-primary-foreground/80 text-sm mb-6">
          Get a free consultation and estimate today. No obligation, no hidden fees.
        </p>
        <div className="flex gap-3">
          <a
            href="tel:+919876543210"
            className="flex-1 py-3 text-center rounded-xl bg-secondary text-secondary-foreground font-semibold text-sm flex items-center justify-center gap-2 active:opacity-80 transition-opacity"
          >
            <Phone className="w-4 h-4" /> Call Now
          </a>
          <a
            href="https://wa.me/919876543210?text=Hi%2C%20I%20want%20a%20free%20quote%20for%20my%20project"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3 text-center rounded-xl bg-accent text-accent-foreground font-semibold text-sm flex items-center justify-center gap-2 active:opacity-80 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" /> Free Quote
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default CTABanner;
