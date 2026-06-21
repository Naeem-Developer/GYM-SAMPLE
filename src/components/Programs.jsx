import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, Activity, Flower2, Target, Flame, Bike, X } from "lucide-react";
import { gymData } from "../data/content";

const iconMap = {
  Dumbbell: <Dumbbell size={32} />,
  Activity: <Activity size={32} />,
  Flower2: <Flower2 size={32} />,
  Target: <Target size={32} />,
  Flame: <Flame size={32} />,
  Bike: <Bike size={32} />
};

export default function Programs() {
  const [selectedProgram, setSelectedProgram] = useState(null);

  return (
    <section id="programs" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase">Our <span className="text-primary">Programs</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Whether your goal is to build strength, increase endurance, or improve flexibility, we have a specialized program designed to get you there.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gymData.programs.map((prog, i) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-surface p-8 rounded-lg border border-white/5 hover:border-primary/50 transition-colors group relative overflow-hidden"
            >
              {/* Background accent */}
              <div className="absolute top-0 right-0 p-8 text-primary/5 -translate-y-4 translate-x-4 group-hover:scale-110 transition-transform duration-500">
                {iconMap[prog.icon] && React.cloneElement(iconMap[prog.icon], { size: 120 })}
              </div>

              <div className="relative z-10">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  {iconMap[prog.icon]}
                </div>
                <h3 className="text-2xl font-bold mb-3 uppercase tracking-wide">{prog.title}</h3>
                <p className="text-gray-400 mb-6 min-h-[80px]">
                  {prog.description}
                </p>
                <button
                  onClick={() => setSelectedProgram(prog)}
                  className="text-primary font-bold uppercase tracking-widest text-sm hover:text-primary-hover flex items-center gap-2 group/btn"
                >
                  Learn More 
                  <span className="transform group-hover/btn:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProgram(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-surface rounded-lg shadow-2xl overflow-hidden z-10 border border-white/10"
            >
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white bg-black/20 rounded-full transition-colors z-20"
              >
                <X size={24} />
              </button>
              
              <div className="p-8 md:p-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    {iconMap[selectedProgram.icon]}
                  </div>
                  <h3 className="text-3xl font-black uppercase tracking-tight">{selectedProgram.title}</h3>
                </div>
                
                <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
                  <p className="font-medium text-white text-xl">
                    {selectedProgram.description}
                  </p>
                  <p>
                    {selectedProgram.details}
                  </p>
                </div>
                
                <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4">
                  <a 
                    href="#schedule" 
                    onClick={() => setSelectedProgram(null)}
                    className="flex-1 py-4 bg-primary text-white text-center font-bold uppercase tracking-widest rounded-sm hover:bg-primary-hover transition-colors"
                  >
                    View Schedule
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
