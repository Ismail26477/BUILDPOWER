import { motion } from "framer-motion";
import { Building2, Zap, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";

const services = [
  {
    icon: Building2,
    title: "Construction Work",
    desc: "Residential & commercial building, renovation, and infrastructure development with quality materials.",
    path: "/services/construction",
  },
  {
    icon: Zap,
    title: "Electrical Services",
    desc: "Complete wiring, panel installation, maintenance & troubleshooting by certified electricians.",
    path: "/services/electrical",
  },
  {
    icon: Sun,
    title: "Solar Installation",
    desc: "Rooftop solar panels, inverters & net metering solutions for homes and businesses.",
    path: "/services/solar",
  },
];

const ServicesSection = () => {
  const navigate = useNavigate();

  return (
    <section id="services" className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-3xl text-foreground mb-2">Our Services</h2>
        <div className="w-12 h-1 bg-primary rounded-full mb-6" />
      </motion.div>

      <div className="space-y-4">
        {services.map((svc, i) => (
          <motion.button
            key={svc.title}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            onClick={() => navigate(svc.path)}
            className="w-full flex items-start gap-4 p-4 rounded-xl bg-card card-glow text-left active:scale-[0.98] transition-transform"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <svc.icon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-display text-xl text-foreground">{svc.title}</h3>
              <p className="text-muted-foreground text-xs mt-1 leading-relaxed">{svc.desc}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
