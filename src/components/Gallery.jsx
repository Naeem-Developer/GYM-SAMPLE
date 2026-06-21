import { motion } from "framer-motion";
import { gymData } from "../data/content";

export default function Gallery() {
  return (
    <section className="py-2 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 bg-background">
      {gymData.gallery.map((img, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="aspect-square relative overflow-hidden group"
        >
          <img 
            src={img} 
            alt={`Gym facility ${i + 1}`} 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </motion.div>
      ))}
    </section>
  );
}
