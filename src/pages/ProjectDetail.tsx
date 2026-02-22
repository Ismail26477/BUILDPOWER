import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Clock, CheckCircle, Phone, MessageCircle } from "lucide-react";
import { allProjects } from "@/data/projects";
import { useState } from "react";

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = allProjects.find((p) => p.id === id);
  const [activeImg, setActiveImg] = useState(0);

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-foreground font-display text-2xl mb-4">Project Not Found</p>
          <button onClick={() => navigate("/")} className="text-primary text-sm">Go Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto">
      {/* Gallery */}
      <div className="relative h-[50vh] overflow-hidden">
        <div
          className="flex h-full transition-transform duration-500 ease-in-out"
          style={{ width: `${project.gallery.length * 100}%`, transform: `translateX(-${activeImg * (100 / project.gallery.length)}%)` }}
        >
          {project.gallery.map((img, i) => (
            <div key={i} className="w-full h-full shrink-0" style={{ width: `${100 / project.gallery.length}%` }}>
              <img src={img} alt={`${project.title} ${i + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 hero-overlay pointer-events-none" />

        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 z-10 p-2 rounded-lg bg-secondary/80 text-secondary-foreground"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {project.gallery.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveImg(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === activeImg ? "w-6 bg-primary" : "w-2 bg-muted/50"}`}
            />
          ))}
        </div>
      </div>

      <div className="section-padding">
        <span className="text-xs font-semibold text-primary-foreground bg-primary px-3 py-1 rounded-full">
          {project.category}
        </span>
        <h1 className="font-display text-3xl text-foreground mt-3 mb-2">{project.title}</h1>

        <div className="flex gap-4 mb-4">
          <div className="flex items-center gap-1 text-muted-foreground text-xs">
            <MapPin className="w-3.5 h-3.5" /> {project.location}
          </div>
          <div className="flex items-center gap-1 text-muted-foreground text-xs">
            <Clock className="w-3.5 h-3.5" /> {project.duration}
          </div>
        </div>

        <p className="text-muted-foreground text-sm leading-relaxed mb-6">{project.description}</p>

        <h3 className="font-display text-2xl text-foreground mb-3">Project Highlights</h3>
        <div className="space-y-3 mb-8">
          {project.highlights.map((h, i) => (
            <motion.div
              key={h}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm text-foreground">{h}</span>
            </motion.div>
          ))}
        </div>

        <div className="flex gap-3">
          <a href="tel:+919876543210" className="flex-1 py-3 text-center rounded-xl bg-primary text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2">
            <Phone className="w-4 h-4" /> Call
          </a>
          <a
            href={`https://wa.me/919876543210?text=${encodeURIComponent(`Hi, I saw your project "${project.title}" and I'm interested in similar work`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3 text-center rounded-xl bg-accent text-accent-foreground font-semibold text-sm flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" /> Enquiry
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
