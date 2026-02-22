import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { allProjects } from "@/data/projects";

const tabs = ["All", "Construction", "Electrical", "Solar"] as const;

const Gallery = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>("All");

  const filtered = activeTab === "All" ? allProjects : allProjects.filter((p) => p.category === activeTab);

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-secondary/95 backdrop-blur-md border-b border-border/20">
        <div className="flex items-center gap-3 px-4 h-14">
          <button onClick={() => navigate("/")} className="p-2 rounded-lg text-secondary-foreground">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display text-xl text-secondary-foreground tracking-wider">Project Gallery</h1>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4">
        <p className="text-muted-foreground text-xs mb-4">{filtered.length} projects found</p>

        <div className="grid grid-cols-2 gap-3">
          {filtered.map((p, i) => (
            <motion.button
              key={p.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => navigate(`/projects/${p.id}`)}
              className="relative aspect-square rounded-xl overflow-hidden active:scale-95 transition-transform"
            >
              <img src={p.img} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-foreground/40 flex flex-col items-center justify-end pb-3">
                <span className="text-xs font-semibold text-primary-foreground bg-primary/80 px-2 py-0.5 rounded-full mb-1">
                  {p.category}
                </span>
                <span className="text-xs text-primary-foreground font-medium text-center px-2">{p.title}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
