import { motion } from "framer-motion";
import { Phone, MessageCircle, Send, MapPin, Clock, Mail } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleWhatsAppEnquiry = () => {
    const msg = `Hi, I am ${form.name}. Phone: ${form.phone}. ${form.message}`;
    window.open(
      `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  return (
    <section id="contact" className="section-padding bg-secondary">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-3xl text-secondary-foreground mb-2">Contact Us</h2>
        <div className="w-12 h-1 bg-primary rounded-full mb-6" />
      </motion.div>

      {/* Contact Info Cards */}
      <div className="grid grid-cols-1 gap-3 mb-6">
        <div className="flex items-center gap-3 bg-secondary/50 rounded-xl p-3 border border-border/10">
          <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted">Office Address</p>
            <p className="text-sm text-secondary-foreground font-medium">123 Main Street, City Center</p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-secondary/50 rounded-xl p-3 border border-border/10">
          <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted">Working Hours</p>
            <p className="text-sm text-secondary-foreground font-medium">Mon - Sat: 8AM - 7PM</p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-secondary/50 rounded-xl p-3 border border-border/10">
          <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted">Email</p>
            <p className="text-sm text-secondary-foreground font-medium">info@buildpower.com</p>
          </div>
        </div>
      </div>

      <div className="flex gap-3 mb-6">
        <a
          href="tel:+919876543210"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm active:opacity-80 transition-opacity"
        >
          <Phone className="w-4 h-4" /> Call Now
        </a>
        <a
          href="https://wa.me/919876543210?text=Hi%2C%20I%20am%20interested%20in%20your%20services"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-accent text-accent-foreground font-semibold text-sm active:opacity-80 transition-opacity"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-3 mb-6"
      >
        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border/30 text-secondary-foreground placeholder:text-muted text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border/30 text-secondary-foreground placeholder:text-muted text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <textarea
          placeholder="Your Message"
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border/30 text-secondary-foreground placeholder:text-muted text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
        <button
          onClick={handleWhatsAppEnquiry}
          className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2 active:opacity-80 transition-opacity"
        >
          <Send className="w-4 h-4" /> Send Enquiry via WhatsApp
        </button>
      </motion.div>

      {/* Google Maps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-xl overflow-hidden border border-border/20"
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.851805063285!2d72.57136261496754!3d23.022504984953774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sAhmedabad%2C%20Gujarat%2C%20India!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          width="100%"
          height="200"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Our Location"
        />
      </motion.div>
    </section>
  );
};

export default ContactSection;
