import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronRight } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import hero4 from "@/assets/hero-4.jpg";

const slides = [
  { img: hero1, heading: "Building Smart Energy Solutions", sub: "Quality construction services you can trust" },
  { img: hero2, heading: "Expert Electrical Services", sub: "Safe, reliable & certified electrical work" },
  { img: hero3, heading: "Solar Power Installation", sub: "Harness clean energy for your home & business" },
  { img: hero4, heading: "Modern Infrastructure", sub: "From foundation to finish, we deliver excellence" },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const next = useCallback(() => {
    setCurrent((p) => (p + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((p) => (p - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [next]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
  };

  return (
    <section
      id="home"
      className="relative h-[80vh] overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* All images stacked, CSS transition for smooth scroll effect */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ width: `${slides.length * 100}%`, transform: `translateX(-${current * (100 / slides.length)}%)` }}
      >
        {slides.map((s, i) => (
          <div key={i} className="relative w-full h-full shrink-0" style={{ width: `${100 / slides.length}%` }}>
            <img
              src={s.img}
              alt={s.heading}
              className="w-full h-full object-cover"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>

      <div className="absolute inset-0 hero-overlay pointer-events-none" />

      <div className="absolute bottom-0 left-0 right-0 p-6 pb-10 z-10">
        <h1
          key={`h-${current}`}
          className="font-display text-primary-foreground text-4xl leading-tight mb-2 animate-fade-in"
        >
          {slides[current].heading}
        </h1>
        <p
          key={`p-${current}`}
          className="text-muted text-sm mb-5 animate-fade-in"
          style={{ animationDelay: "0.15s" }}
        >
          {slides[current].sub}
        </p>

        <div className="flex gap-3">
          <a
            href="tel:+919876543210"
            className="flex-1 py-3 text-center rounded-lg bg-primary text-primary-foreground font-semibold text-sm active:opacity-80 transition-opacity"
          >
            📞 Call Now
          </a>
          <a
            href="https://wa.me/919876543210?text=Hi%2C%20I%20am%20interested%20in%20your%20services"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3 text-center rounded-lg bg-accent text-accent-foreground font-semibold text-sm flex items-center justify-center gap-1 active:opacity-80 transition-opacity"
          >
            WhatsApp <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-6 bg-primary" : "w-2 bg-muted/50"}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
