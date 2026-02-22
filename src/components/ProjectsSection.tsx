import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { allProjects } from "@/data/projects";
import { ArrowRight } from "lucide-react";

const ProjectsSection = () => {
  const navigate = useNavigate();
  const featured = allProjects.slice(0, 6);

  return (
    <section id="projects" className="section-padding bg-card">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-3xl text-foreground mb-2">Our Projects</h2>
        <div className="w-12 h-1 bg-primary rounded-full mb-6" />
      </motion.div>

      <div className="grid grid-cols-2 gap-3">
        {featured.map((p, i) => (
          <motion.button
            key={p.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            onClick={() => navigate(`/projects/${p.id}`)}
            className="relative aspect-square rounded-xl overflow-hidden group active:scale-95 transition-transform"
          >
            <img src={p.img} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-foreground/40 flex flex-col items-center justify-end pb-3">
              <span className="text-xs font-semibold text-primary-foreground bg-primary/80 px-2 py-0.5 rounded-full mb-1">
                {p.category}
              </span>
              <span className="text-xs text-primary-foreground font-medium">{p.title}</span>
            </div>
          </motion.button>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        onClick={() => navigate("/gallery")}
        className="mt-6 w-full py-3 rounded-xl bg-primary/10 text-primary font-semibold text-sm flex items-center justify-center gap-2 active:opacity-80 transition-opacity"
      >
        View All Projects <ArrowRight className="w-4 h-4" />
      </motion.button>
    </section>
  );
};

export default ProjectsSection;
