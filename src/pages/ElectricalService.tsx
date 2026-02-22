import { motion } from "framer-motion";
import { ArrowLeft, Phone, MessageCircle, CheckCircle, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import hero2 from "@/assets/hero-2.jpg";
import project2 from "@/assets/project-2.jpg";
import project5 from "@/assets/project-5.jpg";
import project9 from "@/assets/project-9.jpg";
import project12 from "@/assets/project-12.jpg";
import { allProjects } from "@/data/projects";

const features = [
  "Complete House Wiring & Rewiring",
  "Electrical Panel Installation",
  "Industrial Electrical Work",
  "Generator & Inverter Setup",
  "LED Lighting Solutions",
  "Outdoor & Landscape Lighting",
  "Maintenance & Troubleshooting",
  "Safety Inspection & Certification",
];

const faqs = [
  { q: "Do you handle industrial electrical work?", a: "Yes, we handle HT/LT panels, motor connections, cable trays, and complete factory electrical infrastructure." },
  { q: "Are your electricians licensed?", a: "All our electricians hold government-issued licenses and undergo regular safety training." },
  { q: "Do you offer maintenance contracts?", a: "Yes, we provide annual maintenance contracts (AMC) for residential, commercial, and industrial clients." },
  { q: "What about emergency repairs?", a: "We offer 24/7 emergency electrical repair services. Call our helpline anytime for urgent assistance." },
];

const ElectricalService = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const electricalProjects = allProjects.filter(p => p.category === "Electrical");

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto">
      <div className="relative h-[50vh]">
        <img src={hero2} alt="Electrical" className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <button onClick={() => navigate("/")} className="absolute top-4 left-4 z-10 p-2 rounded-lg bg-secondary/80 text-secondary-foreground">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="absolute bottom-6 left-5 z-10">
          <h1 className="font-display text-4xl text-primary-foreground">Electrical Services</h1>
          <p className="text-muted text-sm mt-1">Safe & certified electrical solutions</p>
        </div>
      </div>

      <div className="section-padding">
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          Our certified electricians deliver safe, reliable electrical work for homes, offices, and industries. 
          From wiring to panel installation, we handle it all with precision.
        </p>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
          We specialize in both new installations and upgrades of existing systems. All our work 
          meets national electrical safety standards with proper earthing and protection systems.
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

        <h3 className="font-display text-2xl text-foreground mb-4">Our Electrical Work</h3>
        <div className="grid grid-cols-2 gap-3 mb-8">
          {[project2, project5, project9, project12].map((img, i) => (
            <img key={i} src={img} alt="Project" className="rounded-xl object-cover aspect-square" loading="lazy" />
          ))}
        </div>

        <h3 className="font-display text-2xl text-foreground mb-4">Featured Projects</h3>
        <div className="space-y-3 mb-8">
          {electricalProjects.slice(0, 3).map((p) => (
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
          <a href="https://wa.me/919876543210?text=Hi%2C%20I%20need%20electrical%20services" target="_blank" rel="noopener noreferrer" className="flex-1 py-3 text-center rounded-xl bg-accent text-accent-foreground font-semibold text-sm flex items-center justify-center gap-2">
            <MessageCircle className="w-4 h-4" /> Enquiry
          </a>
        </div>
      </div>
    </div>
  );
};

export default ElectricalService;
