import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const timelineData = [
  { year: "2019", title: "Tech Learning Phase", desc: "Mastered full-stack development, diving deep into React, Node.js, and modern frameworks." },
  { year: "2020", title: "Shopify & E-commerce", desc: "Built and scaled e-commerce brands, generating revenue through Shopify ecosystems." },
  { year: "2021", title: "AI Automation", desc: "Pioneered AI-driven workflow automation using n8n, GPT models, and custom integrations." },
  { year: "2022", title: "SaaS Building", desc: "Architected scalable SaaS products serving clients across USA and India." },
  { year: "2023+", title: "Content Empire", desc: "Built a content-driven brand empire spanning YouTube, social media, and thought leadership." },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative overflow-hidden">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-body">The Journey</span>
          <h2 className="text-4xl md:text-6xl font-heading font-black mt-4 text-gradient">
            About MR ROHIT
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-6 text-lg font-body leading-relaxed">
            A visionary tech entrepreneur building the future of AI-powered business — from e-commerce empires to SaaS platforms that serve thousands.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/50 to-gold/50" />

          {timelineData.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative flex items-start mb-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} flex-row`}
            >
              <div className={`flex-1 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"} pl-12 md:pl-0`}>
                <div className="glass-card-hover p-6">
                  <span className="text-gold font-heading font-bold text-sm">{item.year}</span>
                  <h3 className="text-foreground font-heading font-bold text-xl mt-1">{item.title}</h3>
                  <p className="text-muted-foreground font-body text-sm mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </div>

              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary shadow-[0_0_12px_hsl(217_91%_60%/0.6)] mt-8" />

              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
