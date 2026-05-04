/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Zap, 
  MapPin, 
  Instagram, 
  Mail, 
  Phone, 
  ArrowRight, 
  Battery, 
  Gauge, 
  ShieldCheck, 
  Leaf, 
  ChevronDown,
  MessageCircle,
  Clock,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Constants & Types ---
const WHATSAPP_LINK = "https://wa.me/923252292290";
const EMAIL = "info@evee.com";
const INSTAGRAM = "https://instagram.com/evee_electric";
const MAP_LINK = "https://maps.app.goo.gl/3GLr1T9vg7PRPah27";

const COLLECTION = [
  {
    id: 'lx',
    name: 'Evee LX',
    price: 'PKR 160,000',
    description: 'Ultimate performance with 70-90km range and Graphene battery.',
    specs: { speed: '45 km/h', range: '90 km', motor: '1000W' },
    image: 'https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'flipper',
    name: 'Evee Flipper',
    price: 'PKR 95,000',
    description: 'The compact urban companion for seamless city navigation.',
    specs: { speed: '35 km/h', range: '50 km', motor: '550W' },
    image: 'https://images.unsplash.com/photo-1605218403317-6e5ce0017101?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sqube',
    name: 'Evee Sqube',
    price: 'PKR 235,000',
    description: 'Futuristic heavy-duty power for those who demand more.',
    specs: { speed: '65 km/h', range: '90 km', motor: '2500W' },
    image: 'https://images.unsplash.com/photo-1627280373738-48b067d029e2?auto=format&fit=crop&q=80&w=800'
  }
];

const FEATURES = [
  { icon: <Battery className="w-6 h-6" />, title: "Graphene Battery", desc: "Long-lasting power with rapid charge tech." },
  { icon: <Zap className="w-6 h-6" />, title: "Powerful Motor", desc: "Up to 2500W of silent, efficient performance." },
  { icon: <ShieldCheck className="w-6 h-6" />, title: "3-Year Warranty", desc: "Peace of mind with our comprehensive coverage." },
  { icon: <Leaf className="w-6 h-6" />, title: "Zero Emissions", desc: "100% electric, 100% eco-friendly transport." }
];

const FAQS = [
  { q: "What is the charging time?", a: "Standard models take 4-5 hours for a full charge, while high-capacity models might take up to 7 hours depending on the charger used." },
  { q: "Do I need a registration?", a: "Yes, all our high-speed electric scooters require standard registration according to local traffic laws." },
  { q: "What is the warranty coverage?", a: "We provide 24 months warranty on the motor and 18 months on the battery and controller." }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
            <Zap className="text-white w-6 h-6" fill="currentColor" />
          </div>
          <span className="font-display font-bold text-2xl tracking-tighter text-slate-900">EVEE</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <a href="#home" className="text-sm font-medium text-slate-600 hover:text-emerald-500 transition-colors">Home</a>
          <a href="#about" className="text-sm font-medium text-slate-600 hover:text-emerald-500 transition-colors">About</a>
          <a href="#collection" className="text-sm font-medium text-slate-600 hover:text-emerald-500 transition-colors">Collection</a>
          <a href="#features" className="text-sm font-medium text-slate-600 hover:text-emerald-500 transition-colors">Features</a>
          <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-emerald-500 transition-colors">Contact</a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-emerald-600 transition-all shadow-lg shadow-slate-200">
            Get Started
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-slate-900">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-slate-100 p-6 flex flex-col gap-4 shadow-xl md:hidden"
          >
            {['Home', 'About', 'Collection', 'Features', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-slate-600 h-12 flex items-center border-b border-slate-50 last:border-0"
              >
                {item}
              </a>
            ))}
            <a 
              href={WHATSAPP_LINK} 
              className="bg-emerald-500 text-white h-14 rounded-2xl flex items-center justify-center font-bold text-lg mt-2 shadow-lg shadow-emerald-100"
            >
              Contact on WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ children, badge, center = false }: { children: React.ReactNode, badge?: string, center?: boolean }) => (
  <div className={`mb-12 md:mb-16 ${center ? 'text-center' : ''}`}>
    {badge && (
      <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold uppercase tracking-widest">
        {badge}
      </span>
    )}
    <h2 className={`font-display text-3xl md:text-5xl font-bold leading-tight ${center ? 'mx-auto max-w-2xl' : ''}`}>
      {children}
    </h2>
  </div>
);

export default function App() {
  return (
    <div className="overflow-x-hidden pt-20">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative px-6 py-20 md:py-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-50/30 -z-10 blur-3xl rounded-full" />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-emerald-500 font-bold uppercase tracking-[0.2em] text-sm md:text-base">Revolutionizing Mobility</span>
              <h1 className="mt-4 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] text-gradient">
                High-Speed <br /> Electric Bike
              </h1>
              <p className="mt-6 text-slate-500 text-lg md:text-xl max-w-lg leading-relaxed">
                Experience the next era of urban transport. Premium design meets legendary performance with the all-new Evee series.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href={WHATSAPP_LINK} className="px-10 py-5 bg-emerald-500 text-white rounded-2xl font-bold text-lg hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 shadow-2xl shadow-emerald-200">
                Order Now <ArrowRight className="w-5 h-5" />
              </a>
              <a href={WHATSAPP_LINK} className="px-10 py-5 bg-white text-slate-900 border-2 border-slate-100 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all text-center">
                Free Test Ride
              </a>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-slate-100">
              {[
                { label: 'Top Speed', value: '65 km/h' },
                { label: 'Long Range', value: '90km' },
                { label: 'Charging', value: '4-5 hrs' },
                { label: 'Power', value: '2500W' }
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-display font-bold text-slate-900">{stat.value}</div>
                  <div className="text-sm text-slate-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-1 relative"
          >
            <div className="absolute -inset-10 bg-emerald-50 rounded-full blur-3xl opacity-50 -z-10" />
            <img 
              src="https://images.unsplash.com/photo-1627280373738-48b067d029e2?auto=format&fit=crop&q=80&w=1200" 
              alt="Evee Premium Electric Bike" 
              className="w-full h-auto drop-shadow-[0_50px_50px_rgba(0,0,0,0.15)] object-contain"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* --- COLLECTION SECTION --- */}
      <section id="collection" className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading badge="The Lineup" center>Our Premium Collection</SectionHeading>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COLLECTION.map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="premium-card group"
              >
                <div className="aspect-[4/5] overflow-hidden bg-slate-100 relative">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur-md rounded-2xl border border-white/50 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      {Object.entries(product.specs).map(([k, v]) => (
                        <div key={k}>
                          <div className="text-xs font-bold text-slate-400 uppercase">{k}</div>
                          <div className="text-sm font-bold text-slate-900">{v}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-display text-2xl font-bold text-slate-900">{product.name}</h3>
                    <span className="text-emerald-500 font-bold">{product.price}</span>
                  </div>
                  <p className="text-slate-500 mb-8 line-clamp-2">{product.description}</p>
                  <a href={WHATSAPP_LINK} className="w-full bg-slate-50 text-slate-900 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-500 hover:text-white transition-all group/btn">
                    Order via WhatsApp
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1 relative">
            <div className="absolute -inset-4 border border-emerald-100 rounded-[2rem] -z-10 translate-x-8 translate-y-8" />
            <img 
              src="https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=1000" 
              alt="Evee Riders" 
              className="rounded-[2.5rem] shadow-2xl shadow-slate-200" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-2xl shadow-slate-200 border border-slate-50 hidden md:block">
              <div className="text-4xl font-display font-bold text-emerald-500 mb-1">500+</div>
              <div className="text-slate-500 font-semibold uppercase tracking-widest text-xs">Happy Riders</div>
            </div>
          </div>
          <div className="flex-1 space-y-8">
            <SectionHeading badge="The Company">Redefining Urban Mobility in Pakistan</SectionHeading>
            <p className="text-slate-500 text-lg leading-relaxed">
              Evee is more than just a scooter brand. We are a movement towards efficient, silent, and sustainable transport. Our bikes are engineered for the unique challenges of modern city traffic while providing a luxury feel that turns heads.
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              {[
                { title: 'Innovation', desc: 'Cutting-edge graphene battery technology for superior life.' },
                { title: 'Community', desc: 'Join a growing family of eco-conscious enthusiasts.' }
              ].map((point) => (
                <div key={point.title} className="p-6 bg-slate-50 rounded-2xl">
                  <div className="font-bold text-slate-900 mb-2">{point.title}</div>
                  <div className="text-sm text-slate-400">{point.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section id="features" className="py-24 px-6 bg-emerald-500 text-white rounded-[3rem] mx-6">
        <div className="max-w-7xl mx-auto text-center pb-20">
          <SectionHeading center badge="Why Choose Us"><span className="text-white">Exceptional Engineering</span></SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {FEATURES.map((feature, idx) => (
              <motion.div 
                key={feature.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center group"
              >
                <div className="mb-6 w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-emerald-600 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-emerald-50/70">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- COMPARISON TABLE --- */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeading center badge="Specifications">Technical Comparison</SectionHeading>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="py-6 px-4 text-left text-sm font-bold text-slate-400 uppercase tracking-widest">Model</th>
                  <th className="py-6 px-4 text-center text-sm font-bold text-emerald-500">Flipper</th>
                  <th className="py-6 px-4 text-center text-sm font-bold text-emerald-500">LX</th>
                  <th className="py-6 px-4 text-center text-sm font-bold text-emerald-500">Sqube</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[
                  ['Motor Power', '550W', '1000W', '2500W'],
                  ['Max Speed', '35 km/h', '45 km/h', '65 km/h'],
                  ['Range (Max)', '50 km', '90 km', '90 km'],
                  ['Battery Tech', 'Chillwee Graphene', 'Graphene', 'Graphene'],
                  ['Launch Price', 'PKR 95K', 'PKR 160K', 'PKR 235K']
                ].map(([label, ...values]) => (
                  <tr key={label} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-6 px-4 font-bold text-slate-900">{label}</td>
                    {values.map((v, i) => (
                      <td key={i} className="py-6 px-4 text-center text-slate-500 font-medium">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading center badge="Voices">What Riders Say</SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Sarah Khan", role: "Daily Commuter", review: "The Flipper is perfect for my office runs. Lightweight and charging is super easy at home.", img: "https://i.pravatar.cc/150?u=sarah" },
              { name: "Ahmed Raza", role: "Tech Enthusiast", review: "The Sqube power is insane. It pulls instantly and feels remarkably stable at higher speeds.", img: "https://i.pravatar.cc/150?u=ahmed" },
              { name: "Zainab Malik", role: "Nature Lover", review: "Absolutely love the silent motor. Riding through the park early morning is now a meditative experience.", img: "https://i.pravatar.cc/150?u=zainab" }
            ].map((t, idx) => (
              <div key={idx} className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full border-2 border-emerald-500" />
                  <div>
                    <div className="font-bold text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-400 font-medium uppercase tracking-widest">{t.role}</div>
                  </div>
                </div>
                <p className="text-slate-500 leading-relaxed italic">"{t.review}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <SectionHeading center badge="FAQ">Common Questions</SectionHeading>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <details key={idx} className="group premium-card">
                <summary className="p-8 flex justify-between items-center cursor-pointer list-none">
                  <span className="font-bold text-lg text-slate-900">{faq.q}</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-8 pb-8 text-slate-500 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* --- BOOKING CTA --- */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-emerald-600 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent pointer-events-none" />
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-8">Try the Evee Experience <br /> for Free Today.</h2>
            <a href={WHATSAPP_LINK} className="inline-flex items-center gap-2 px-12 py-6 bg-white text-emerald-600 rounded-2xl font-bold text-xl hover:scale-105 transition-transform shadow-2xl">
              Book Free Test Ride <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          <div className="flex-1 space-y-10">
            <SectionHeading badge="Get in touch">We're here to help.</SectionHeading>
            
            <div className="space-y-6">
              <a href={WHATSAPP_LINK} className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-slate-100 hover:border-emerald-500 transition-all group">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all">
                  <MessageCircle />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">WhatsApp</div>
                  <div className="text-lg font-bold text-slate-900">+92 325 2292290</div>
                </div>
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-slate-100 hover:border-emerald-500 transition-all group">
                <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <Mail />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Email Us</div>
                  <div className="text-lg font-bold text-slate-900">{EMAIL}</div>
                </div>
              </a>
              <a href={INSTAGRAM} target="_blank" className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-slate-100 hover:border-emerald-500 transition-all group">
                <div className="w-14 h-14 bg-pink-50 text-pink-500 rounded-2xl flex items-center justify-center group-hover:bg-pink-500 group-hover:text-white transition-all">
                  <Instagram />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Instagram</div>
                  <div className="text-lg font-bold text-slate-900">@evee_electric</div>
                </div>
              </a>
            </div>
          </div>
          
          <div className="flex-1">
            <div className="rounded-[2.5rem] overflow-hidden bg-slate-200 aspect-video lg:aspect-square relative shadow-2xl">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115860.05260177726!2d67.01358044335939!3d24.8424072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e70a31f45a9%3A0x2506e7fd8316c14c!2sEvee%20Electric!5e0!3m2!1sen!2s!4v1714850000000!5m2!1sen!2s" 
                className="absolute inset-0 w-full h-full grayscale hover:grayscale-0 transition-all duration-700" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-950 text-slate-400 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <Zap className="text-emerald-500 w-8 h-8" fill="currentColor" />
                <span className="font-display font-bold text-3xl tracking-tighter text-white">EVEE</span>
              </div>
              <p className="max-w-xs text-lg leading-relaxed mb-10">
                Pioneering the future of electric mobility in Pakistan with style, performance, and sustainability.
              </p>
              <div className="flex gap-4">
                {[Instagram, Mail, MessageCircle].map((Icon, idx) => (
                  <a key={idx} href="#" className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Quick Links</h4>
              <ul className="space-y-4 font-medium">
                <li><a href="#home" className="hover:text-emerald-500 transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-emerald-500 transition-colors">About Us</a></li>
                <li><a href="#collection" className="hover:text-emerald-500 transition-colors">Collection</a></li>
                <li><a href="#contact" className="hover:text-emerald-500 transition-colors">Store Locator</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Support</h4>
              <ul className="space-y-4 font-medium">
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Warranty Policy</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Service Center</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Dealer Portal</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">User Manual</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-900 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2026 Evee Electric. All rights reserved.</p>
            <div className="flex gap-10">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* --- FLOATING WHATSAPP --- */}
      <a 
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[100] group"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-25 group-hover:opacity-0 transition-opacity" />
        <div className="relative w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/40 hover:scale-110 transition-transform">
          <MessageCircle className="w-8 h-8 fill-current" />
        </div>
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white px-4 py-2 rounded-xl shadow-xl border border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap font-bold text-slate-900">
          Chat with us!
        </div>
      </a>
    </div>
  );
}
