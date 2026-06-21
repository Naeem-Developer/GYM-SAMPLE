import { useState } from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { gymData } from "../data/content";

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase">Membership <span className="text-primary">Plans</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-10">
            Choose the plan that fits your goals. No hidden fees, no long-term contracts. Just results.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-lg font-medium transition-colors ${!isYearly ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="w-16 h-8 bg-surface rounded-full relative border border-white/20 p-1 transition-colors hover:border-primary/50"
            >
              <div 
                className={`w-6 h-6 bg-primary rounded-full transition-transform duration-300 ${isYearly ? 'translate-x-8' : 'translate-x-0'}`} 
              />
            </button>
            <span className={`text-lg font-medium transition-colors ${isYearly ? 'text-white' : 'text-gray-500'}`}>
              Yearly <span className="text-primary text-sm ml-1">(Save 15%)</span>
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {gymData.pricing.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative bg-surface p-8 rounded-lg border ${plan.isPopular ? 'border-primary shadow-[0_0_30px_rgba(255,87,34,0.15)]' : 'border-white/10'}`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold uppercase tracking-widest py-1 px-4 rounded-sm">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-black uppercase tracking-wide mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black">${isYearly ? plan.yearlyPrice : plan.monthlyPrice}</span>
                <span className="text-gray-400">/{isYearly ? 'year' : 'month'}</span>
              </div>

              <ul className="space-y-4 mb-8 min-h-[220px]">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="text-primary shrink-0 mt-1" size={18} />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 font-bold uppercase tracking-widest rounded-sm transition-all ${
                plan.isPopular 
                  ? 'bg-primary hover:bg-primary-hover text-white' 
                  : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
              }`}>
                Choose {plan.name}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
