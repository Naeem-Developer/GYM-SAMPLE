import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setStatus("submitting");
      // Simulate API call
      setTimeout(() => {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      }, 1500);
    }
  };

  return (
    <section id="contact" className="py-24 bg-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase">Get In <span className="text-primary">Touch</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Ready to start your journey? Have questions about our programs? Drop us a message or visit us in person.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info & Map */}
          <div className="space-y-12">
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wide text-white mb-1">Location</h4>
                  <p className="text-gray-400">123 Iron Street<br />Strength City, NY 10001</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center text-primary shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wide text-white mb-1">Hours</h4>
                  <p className="text-gray-400">Mon-Fri: 5am - 11pm<br />Sat-Sun: 7am - 8pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center text-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wide text-white mb-1">Phone</h4>
                  <p className="text-gray-400">(555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center text-primary shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wide text-white mb-1">Email</h4>
                  <p className="text-gray-400">info@pulsefitness.com</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-background border border-white/10 rounded-lg flex items-center justify-center grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all">
              <div className="text-center text-gray-500">
                <MapPin size={48} className="mx-auto mb-2 opacity-50" />
                <p className="font-medium uppercase tracking-widest text-sm">Interactive Map Location</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background p-8 md:p-10 rounded-lg border border-white/5"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className={`w-full bg-surface border ${errors.name ? 'border-red-500' : 'border-white/10'} rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors`}
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1 uppercase tracking-wide">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className={`w-full bg-surface border ${errors.email ? 'border-red-500' : 'border-white/10'} rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors`}
                  placeholder="john@example.com"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1 uppercase tracking-wide">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Message</label>
                <textarea
                  id="message"
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className={`w-full bg-surface border ${errors.message ? 'border-red-500' : 'border-white/10'} rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none`}
                  placeholder="How can we help you?"
                ></textarea>
                {errors.message && <p className="text-red-500 text-xs mt-1 uppercase tracking-wide">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className={`w-full py-4 font-bold uppercase tracking-widest rounded-sm transition-all flex items-center justify-center ${
                  status === "success" 
                    ? "bg-green-500 text-white" 
                    : "bg-primary hover:bg-primary-hover text-white disabled:opacity-70 disabled:cursor-not-allowed"
                }`}
              >
                {status === "submitting" ? "Sending..." : status === "success" ? "Message Sent!" : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
