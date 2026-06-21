import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { gymData } from "../data/content";

function Counter({ end, label }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const target = parseInt(end.replace(/\D/g, ''));
          const suffix = end.replace(/\d/g, '');
          const duration = 2000;
          const stepTime = Math.abs(Math.floor(duration / target));
          
          const timer = setInterval(() => {
            start += 1;
            setCount(start);
            if (start === target) {
              clearInterval(timer);
            }
          }, stepTime);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [end, hasAnimated]);

  return (
    <div ref={ref} className="text-center">
      <h3 className="text-5xl md:text-6xl font-black text-primary mb-2">
        {count}{end.replace(/\d/g, '')}
      </h3>
      <p className="text-gray-400 uppercase tracking-widest text-sm font-medium">{label}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 bg-surface relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              MORE THAN JUST A <span className="text-primary">GYM</span>
            </h2>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              At PULSE Fitness, we believe that true fitness is about breaking boundaries. It’s not just about the equipment you use, but the community that supports you and the mindset you develop.
            </p>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Founded by professional athletes, our facility is engineered to provide an elite training experience for everyone, regardless of their starting point. We supply the tools, the knowledge, and the atmosphere. You supply the hard work.
            </p>
            <div className="flex gap-4">
              <div className="w-1.5 h-auto bg-primary"></div>
              <p className="italic text-gray-300 font-medium">
                "We don't use machines. We build them."
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12">
            {gymData.stats.map((stat, i) => (
              <Counter key={i} end={stat.value} label={stat.label} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
