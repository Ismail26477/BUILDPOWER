import { motion } from "framer-motion";
import { ArrowLeft, Phone, MessageCircle, CheckCircle, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import hero1 from "@/assets/hero-1.jpg";
import project1 from "@/assets/project-1.jpg";
import project4 from "@/assets/project-4.jpg";
import project7 from "@/assets/project-7.jpg";
import project8 from "@/assets/project-8.jpg";
import project11 from "@/assets/project-11.jpg";
import { allProjects } from "@/data/projects";

const features = [
  "Residential & Commercial Construction",
  "House Building & Renovation",
  "Foundation & Structural Work",
  "Plastering, Painting & Finishing",
  "Interior & Exterior Design",
  "Bathroom & Kitchen Remodeling",
  "Waterproofing & Insulation",
  "Project Management & Consultation",
];

const faqs = [
  { q: "How long does it take to build a house?", a: "A typical 2-3BHK house takes 6-10 months depending on design complexity and weather conditions." },
  { q: "Do you provide architectural design?", a: "Yes, we have in-house architects and also work with external firms for custom designs." },
  { q: "What materials do you use?", a: "We use only ISI-certified materials including ACC/UltraTech cement, TATA TMT steel, and premium fittings." },
  { q: "Do you handle interior work?", a: "Yes, we provide complete interior solutions including modular kitchen, wardrobes, false ceiling, and painting." },
];

const ConstructionService = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const constructionProjects = allProjects.filter(p => p.category === "Construction");

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto">
      <div className="relative h-[50vh]">
        <img src={hero1} alt="Construction" className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <button
          onClick={() => navigate("/")}
          className="absolute top-4 left-4 z-10 p-2 rounded-lg bg-secondary/80 text-secondary-foreground"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="absolute bottom-6 left-5 z-10">
          <h1 className="font-display text-4xl text-primary-foreground">Construction Work</h1>
          <p className="text-muted text-sm mt-1">Building dreams from ground up</p>
        </div>
      </div>

      <div className="section-padding">
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          We provide end-to-end construction solutions for residential and commercial properties. 
          Our experienced team uses quality materials and modern techniques to deliver projects on time.
        </p>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
          From foundation laying to final finishing touches, we manage every aspect of your construction 
          project with precision and professionalism. Our work follows all safety norms and building codes.
        </p>

        <h3 className="font-display text-2xl text-foreground mb-4">What We Offer</h3>
        <div className="space-y-3 mb-8">
          {features.map((f, i) => (
            <motion.div
              key={f}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex items-center gap-3"
            >
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm text-foreground">{f}</span>
            </motion.div>
          ))}
        </div>

        {/* Project Gallery */}
        <h3 className="font-display text-2xl text-foreground mb-4">Our Construction Work</h3>
        <div className="grid grid-cols-2 gap-3 mb-8">
          {[project1, project4, project7, project8, project11].slice(0, 4).map((img, i) => (
            <img key={i} src={img} alt="Project" className="rounded-xl object-cover aspect-square" loading="lazy" />
          ))}
        </div>

        {/* Related projects */}
        <h3 className="font-display text-2xl text-foreground mb-4">Featured Projects</h3>
        <div className="space-y-3 mb-8">
          {constructionProjects.slice(0, 3).map((p) => (
            <button
              key={p.id}
              onClick={() => navigate(`/projects/${p.id}`)}
              className="w-full flex gap-3 p-3 rounded-xl bg-card card-glow text-left active:scale-[0.98] transition-transform"
            >
              <img src={p.img} alt={p.title} className="w-16 h-16 rounded-lg object-cover shrink-0" />
              <div>
                <h4 className="font-display text-lg text-foreground">{p.title}</h4>
                <p className="text-xs text-muted-foreground">{p.location} · {p.duration}</p>
              </div>
            </button>
          ))}
        </div>

        {/* FAQ */}
        <h3 className="font-display text-2xl text-foreground mb-4">Common Questions</h3>
        <div className="space-y-2 mb-8">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl bg-card overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-4 text-left"
              >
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
          <a href="https://wa.me/919876543210?text=Hi%2C%20I%20need%20construction%20services" target="_blank" rel="noopener noreferrer" className="flex-1 py-3 text-center rounded-xl bg-accent text-accent-foreground font-semibold text-sm flex items-center justify-center gap-2">
            <MessageCircle className="w-4 h-4" /> Enquiry
          </a>
        </div>
      </div>
    </div>
  );
};

export default ConstructionService;
