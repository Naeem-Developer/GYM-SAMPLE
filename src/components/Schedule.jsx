import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gymData } from "../data/content";
import { Clock, User } from "lucide-react";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Schedule() {
  const [activeDay, setActiveDay] = useState("Mon");

  return (
    <section id="schedule" className="py-24 bg-surface relative overflow-hidden">
      {/* Background graphic */}
      <div className="absolute top-0 right-0 text-[20vw] font-black leading-none text-white/[0.02] uppercase select-none pointer-events-none">
        Schedule
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase">Class <span className="text-primary">Schedule</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Find the perfect time to sweat. Our schedule is designed to accommodate early birds, night owls, and everyone in between.
          </p>
        </div>

        {/* Day Filter */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {days.map(day => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-6 py-3 font-bold uppercase tracking-wider text-sm transition-all rounded-sm ${
                activeDay === day 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' 
                  : 'bg-background text-gray-400 hover:text-white hover:bg-white/5 border border-white/5'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Schedule List */}
        <div className="max-w-4xl mx-auto min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {gymData.schedule[activeDay]?.map((session, i) => (
                <div 
                  key={i}
                  className="group flex flex-col md:flex-row md:items-center justify-between p-6 bg-background border border-white/5 hover:border-primary/30 rounded-lg transition-colors gap-4"
                >
                  <div className="flex items-center gap-4 md:w-1/4">
                    <Clock className="text-primary" size={24} />
                    <span className="text-xl font-bold font-heading tracking-wide">{session.time}</span>
                  </div>
                  
                  <div className="md:w-1/3">
                    <h4 className="text-xl font-bold uppercase">{session.class}</h4>
                  </div>
                  
                  <div className="flex items-center gap-2 md:w-1/4 text-gray-400">
                    <User size={18} />
                    <span>{session.trainer}</span>
                  </div>
                  
                  <div className="md:w-auto text-right">
                    <button className="px-6 py-2 bg-white/5 hover:bg-primary hover:text-white text-sm font-bold uppercase tracking-widest rounded-sm transition-colors border border-white/10 group-hover:border-primary/50">
                      Book
                    </button>
                  </div>
                </div>
              ))}
              
              {(!gymData.schedule[activeDay] || gymData.schedule[activeDay].length === 0) && (
                <div className="text-center py-12 text-gray-500 italic">
                  No classes scheduled for this day.
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
