import { motion } from "framer-motion";
import { Shield, Award, Users, Clock } from "lucide-react";
import { useRef } from "react";
import { useCountUp } from "@/hooks/useCountUp";

const StatCard = ({ icon: Icon, target, suffix, label }: { icon: any; target: number; suffix: string; label: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(target, 2000, ref);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-secondary rounded-xl p-4 text-center card-glow"
    >
      <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
      <div className="font-display text-2xl text-secondary-foreground">
        {count}{suffix}
      </div>
      <div className="text-xs text-muted">{label}</div>
    </motion.div>
  );
};

const stats = [
  { icon: Shield, target: 10, suffix: "+", label: "Years Experience" },
  { icon: Award, target: 500, suffix: "+", label: "Projects Done" },
  { icon: Users, target: 1000, suffix: "+", label: "Happy Clients" },
  { icon: Clock, target: 24, suffix: "/7", label: "Support" },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-card">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-display text-3xl text-foreground mb-2">About Us</h2>
        <div className="w-12 h-1 bg-primary rounded-full mb-4" />
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          BuildPower is a trusted name in construction, electrical, and solar energy services. 
          Founded in 2014, we have served over 1000 residential and commercial clients across the region.
        </p>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8">
          Our team of licensed professionals, certified electricians, and solar engineers deliver 
          projects on time with guaranteed quality. We use only ISI-certified materials and follow 
          all safety standards.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} icon={stat.icon} target={stat.target} suffix={stat.suffix} label={stat.label} />
        ))}
      </div>
    </section>
  );
};

export default AboutSection;
