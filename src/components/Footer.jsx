import { Dumbbell } from "lucide-react";
import { Instagram, Twitter, Facebook, Youtube } from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="bg-surface pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2 text-3xl font-heading font-black uppercase tracking-wider text-white">
              <Dumbbell className="text-primary" size={40} />
              <span>Pulse</span>
            </a>
            <p className="text-gray-400">
              Forge your body, sharpen your mind, and unlock your true potential with the most elite fitness community.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-primary flex items-center justify-center rounded-sm text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-primary flex items-center justify-center rounded-sm text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-primary flex items-center justify-center rounded-sm text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-primary flex items-center justify-center rounded-sm text-gray-400 hover:text-white transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['About Us', 'Classes', 'Trainers', 'Pricing', 'Schedule'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-gray-400 hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6">Legal</h4>
            <ul className="space-y-3">
              {['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Membership Rules'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-4">
              Subscribe to get fitness tips, special offers, and gym news.
            </p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-background border border-white/10 px-4 py-2 w-full text-white focus:outline-none focus:border-primary transition-colors"
              />
              <button 
                type="submit"
                className="bg-primary hover:bg-primary-hover text-white px-4 py-2 font-bold uppercase tracking-wider transition-colors"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} PULSE Fitness. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
