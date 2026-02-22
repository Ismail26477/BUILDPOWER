import { motion } from "framer-motion";
import { ShieldCheck, ThumbsUp, IndianRupee, Headphones, Hammer, Leaf } from "lucide-react";

const reasons = [
  { icon: ShieldCheck, title: "Licensed & Insured", desc: "All our workers are fully licensed, insured & follow safety protocols" },
  { icon: ThumbsUp, title: "Quality Materials", desc: "We use only ISI-certified and premium grade materials in every project" },
  { icon: IndianRupee, title: "Transparent Pricing", desc: "No hidden charges. Detailed quotation provided before project starts" },
  { icon: Headphones, title: "24/7 Support", desc: "Round-the-clock customer support for emergencies & queries" },
  { icon: Hammer, title: "On-Time Delivery", desc: "We commit to timelines and deliver projects without delays" },
  { icon: Leaf, title: "Eco-Friendly", desc: "Green building practices & energy-efficient solar solutions" },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-3xl text-foreground mb-2">Why Choose Us</h2>
        <div className="w-12 h-1 bg-primary rounded-full mb-6" />
      </motion.div>

      <div className="grid grid-cols-2 gap-3">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-card rounded-xl p-4 card-glow"
          >
            <r.icon className="w-7 h-7 text-primary mb-2" />
            <h3 className="font-display text-lg text-foreground mb-1">{r.title}</h3>
            <p className="text-muted-foreground text-xs leading-relaxed">{r.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
