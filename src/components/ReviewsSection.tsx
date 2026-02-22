import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const reviews = [
  { name: "Rajesh Kumar", location: "Ahmedabad", rating: 5, text: "Excellent construction work! The team completed our home renovation on time and within budget. Highly recommended!" },
  { name: "Priya Sharma", location: "Gandhinagar", rating: 5, text: "Their electrical work is top-notch. Very professional and safe installation. Will definitely hire again." },
  { name: "Amit Patel", location: "Ahmedabad", rating: 5, text: "Best electrical contractors we've worked with. Our entire factory wiring was done flawlessly with all safety certifications." },
  { name: "Sunita Verma", location: "Vadodara", rating: 5, text: "Got solar panels installed by BuildPower. Saving 80% on electricity bills now. Amazing service!" },
  { name: "Vikram Singh", location: "Surat", rating: 5, text: "Professional electrical wiring for our factory. Fast and reliable service with proper safety standards." },
  { name: "Meera Joshi", location: "Rajkot", rating: 5, text: "Outstanding construction quality. They used premium materials and the finishing is absolutely perfect." },
];

const ReviewsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let pos = 0;
    const speed = 0.4;
    let animId: number;

    const scroll = () => {
      if (!isPaused) {
        pos += speed;
        if (pos >= el.scrollWidth / 2) pos = 0;
        el.scrollLeft = pos;
      }
      animId = requestAnimationFrame(scroll);
    };

    animId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animId);
  }, [isPaused]);

  const doubled = [...reviews, ...reviews];

  return (
    <section id="reviews" className="py-14 px-5 bg-secondary">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-8"
      >
        <p className="text-primary text-xs font-semibold uppercase tracking-[0.2em] mb-2">Testimonials</p>
        <h2 className="text-3xl text-secondary-foreground font-bold">Client Reviews</h2>
      </motion.div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-hidden no-scrollbar"
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setTimeout(() => setIsPaused(false), 3000)}
      >
        {doubled.map((r, i) => (
          <div
            key={i}
            className="min-w-[280px] max-w-[280px] bg-secondary/80 border border-border/20 backdrop-blur-sm rounded-2xl p-5 shrink-0"
          >
            <div className="flex gap-0.5 mb-3 justify-center">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star
                  key={j}
                  className={`w-4 h-4 ${j < r.rating ? "text-yellow-400 fill-yellow-400" : "text-muted"}`}
                />
              ))}
            </div>
            <p className="text-secondary-foreground/80 text-sm leading-relaxed mb-4 text-center">
              "{r.text}"
            </p>
            <div className="text-center">
              <p className="text-sm font-bold text-secondary-foreground">{r.name}</p>
              <p className="text-xs text-primary">{r.location}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReviewsSection;
