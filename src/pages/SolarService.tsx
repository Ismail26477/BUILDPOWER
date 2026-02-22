import { motion } from "framer-motion";
import { ArrowLeft, Phone, MessageCircle, CheckCircle, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import hero3 from "@/assets/hero-3.jpg";
import project3 from "@/assets/project-3.jpg";
import project6 from "@/assets/project-6.jpg";
import project10 from "@/assets/project-10.jpg";
import { allProjects } from "@/data/projects";

const features = [
  "Rooftop Solar Panel Installation",
  "Solar Inverter & Battery Setup",
  "Net Metering & Grid Connection",
  "Commercial Solar Solutions",
  "Solar Water Heater Installation",
  "EV Charging Station Setup",
  "Solar Maintenance & Cleaning",
  "Energy Audit & Consultation",
];

const faqs = [
  { q: "How much can I save with solar?", a: "Most residential customers save 60-80% on electricity bills. A 5KW system typically saves ₹3000-4000/month." },
  { q: "What is net metering?", a: "Net metering allows you to export excess solar power to the grid and get credit on your electricity bill." },
  { q: "Is there government subsidy?", a: "Yes, the central government offers up to 40% subsidy on residential rooftop solar systems up to 3KW." },
  { q: "What is the lifespan of solar panels?", a: "Modern solar panels last 25-30 years with minimal performance degradation. We provide 25-year warranty." },
];

const SolarService = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const solarProjects = allProjects.filter(p => p.category === "Solar");

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto">
      <div className="relative h-[50vh]">
        <img src={hero3} alt="Solar" className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <button onClick={() => navigate("/")} className="absolute top-4 left-4 z-10 p-2 rounded-lg bg-secondary/80 text-secondary-foreground">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="absolute bottom-6 left-5 z-10">
          <h1 className="font-display text-4xl text-primary-foreground">Solar Installation</h1>
          <p className="text-muted text-sm mt-1">Clean energy for a better tomorrow</p>
        </div>
      </div>

      <div className="section-padding">
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          Go green with our professional solar panel installation services. We provide complete solar solutions 
          from consultation to installation with excellent after-sales support.
        </p>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
          Our solar engineers design custom systems based on your roof size, energy consumption, and budget. 
          We handle everything including government subsidy paperwork and net metering approvals.
        </p>

        <h3 className="font-display text-2xl text-foreground mb-4">What We Offer</h3>
        <div className="space-y-3 mb-8">
          {features.map((f, i) => (
            <motion.div key={f} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }} className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm text-foreground">{f}</span>
            </motion.div>
          ))}
        </div>

        <h3 className="font-display text-2xl text-foreground mb-4">Our Solar Work</h3>
        <div className="grid grid-cols-2 gap-3 mb-8">
          {[project3, project6, project10].map((img, i) => (
            <img key={i} src={img} alt="Project" className="rounded-xl object-cover aspect-square" loading="lazy" />
          ))}
        </div>

        <h3 className="font-display text-2xl text-foreground mb-4">Featured Projects</h3>
        <div className="space-y-3 mb-8">
          {solarProjects.slice(0, 3).map((p) => (
            <button key={p.id} onClick={() => navigate(`/projects/${p.id}`)} className="w-full flex gap-3 p-3 rounded-xl bg-card card-glow text-left active:scale-[0.98] transition-transform">
              <img src={p.img} alt={p.title} className="w-16 h-16 rounded-lg object-cover shrink-0" />
              <div>
                <h4 className="font-display text-lg text-foreground">{p.title}</h4>
                <p className="text-xs text-muted-foreground">{p.location} · {p.duration}</p>
              </div>
            </button>
          ))}
        </div>

        <h3 className="font-display text-2xl text-foreground mb-4">Common Questions</h3>
        <div className="space-y-2 mb-8">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl bg-card overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-4 text-left">
                <span className="text-sm font-medium text-foreground pr-2">{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-primary shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? "max-h-32 pb-4 px-4" : "max-h-0"}`}>
                <p className="text-muted-foreground text-xs leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <a href="tel:+919876543210" className="flex-1 py-3 text-center rounded-xl bg-primary text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2">
            <Phone className="w-4 h-4" /> Call
          </a>
          <a href="https://wa.me/919876543210?text=Hi%2C%20I%20need%20solar%20installation" target="_blank" rel="noopener noreferrer" className="flex-1 py-3 text-center rounded-xl bg-accent text-accent-foreground font-semibold text-sm flex items-center justify-center gap-2">
            <MessageCircle className="w-4 h-4" /> Enquiry
          </a>
        </div>
      </div>
    </div>
  );
};

export default SolarService;
