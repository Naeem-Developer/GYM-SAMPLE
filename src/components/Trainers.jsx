import { motion } from "framer-motion";
import { Instagram, Twitter } from "./SocialIcons";
import { gymData } from "../data/content";

export default function Trainers() {
  return (
    <section id="trainers" className="py-24 bg-surface">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase">Expert <span className="text-primary">Coaches</span></h2>
            <p className="text-gray-400 text-lg">
              Our team consists of elite professionals dedicated to pushing you beyond your perceived limits. They don't just instruct; they lead by example.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {gymData.trainers.map((trainer, i) => (
            <motion.div 
              key={trainer.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-4">
                <img 
                  src={trainer.image} 
                  alt={trainer.name}
                  className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
                
                {/* Overlay social links */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-4">
                  <a href={trainer.socials.instagram} className="w-10 h-10 bg-primary flex items-center justify-center text-white rounded-sm hover:-translate-y-1 transition-transform">
                    <Instagram size={20} />
                  </a>
                  <a href={trainer.socials.twitter} className="w-10 h-10 bg-white flex items-center justify-center text-background rounded-sm hover:-translate-y-1 transition-transform">
                    <Twitter size={20} />
                  </a>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-2xl font-bold uppercase tracking-wide mb-1">{trainer.name}</h3>
                <p className="text-primary font-medium tracking-wider text-sm uppercase">{trainer.specialty}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
