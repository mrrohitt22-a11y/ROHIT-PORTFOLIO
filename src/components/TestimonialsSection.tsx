import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Alex Chen", role: "CEO, TechFlow USA", text: "MR ROHIT transformed our entire platform. His AI integration saved us 200+ hours monthly. Truly world-class.", rating: 5 },
  { name: "Priya Sharma", role: "Founder, GrowthLab India", text: "From concept to launch in 6 weeks. The SaaS he built for us is now our primary revenue driver.", rating: 5 },
  { name: "Michael Torres", role: "Investor, Apex Ventures", text: "The MVP he delivered helped us secure $2M in funding. Clean code, scalable architecture, impressive execution.", rating: 5 },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-body">Testimonials</span>
          <h2 className="text-4xl md:text-6xl font-heading font-black mt-4 text-gradient">What Clients Say</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-card-hover p-8"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-foreground font-body text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
              <div>
                <div className="text-foreground font-heading font-semibold text-sm">{t.name}</div>
                <div className="text-muted-foreground text-xs">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
