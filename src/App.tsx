import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Quote } from 'lucide-react';
import ChatWidget from './components/ChatWidget';

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 glass border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-primary rounded-full" />
            <span className="font-serif text-2xl font-semibold tracking-tight">Aura</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
            <a href="#about" className="hover:text-brand-primary transition-colors">About</a>
            <a href="#services" className="hover:text-brand-primary transition-colors">Services</a>
            <a href="#testimonials" className="hover:text-brand-primary transition-colors">Testimonials</a>
            <button className="bg-brand-primary text-white px-6 py-2.5 rounded-full hover:bg-brand-primary/90 transition-all shadow-sm">
              Book a Discovery Call
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10 text-brand-primary text-xs font-semibold uppercase tracking-wider mb-6">
                <Star size={12} fill="currentColor" />
                <span>Transform Your Life</span>
              </div>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-light leading-[0.9] mb-8 tracking-tighter">
                Find your <span className="italic">clarity</span>, define your <span className="text-brand-primary">purpose</span>.
              </h1>
              <p className="text-lg text-stone-600 max-w-lg mb-10 leading-relaxed">
                Expert life coaching for high-achievers looking to break through plateaus and design a life of deep fulfillment and intentionality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-brand-primary text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-brand-primary/90 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-brand-primary/20">
                  Start Your Journey <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="border border-stone-200 px-8 py-4 rounded-full text-lg font-medium hover:bg-stone-50 transition-all">
                  View Programs
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000" 
                  alt="Life Coach" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 glass p-6 rounded-2xl shadow-xl max-w-[240px] border border-white/40">
                <p className="font-serif italic text-lg leading-tight mb-2">"The best way to predict the future is to create it."</p>
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-primary">— Sarah Jenkins, Founder</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-stone-100">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Clients Helped', value: '500+' },
              { label: 'Success Rate', value: '98%' },
              { label: 'Years Experience', value: '12+' },
              { label: 'Global Reach', value: '25+' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-serif font-semibold text-brand-primary mb-1">{stat.value}</p>
                <p className="text-sm text-stone-500 uppercase tracking-widest font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Tailored Coaching Programs</h2>
              <p className="text-stone-600 max-w-2xl mx-auto">We don't believe in one-size-fits-all. Our programs are designed to meet you exactly where you are.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Executive Leadership",
                  desc: "Navigate complex corporate landscapes with confidence and emotional intelligence.",
                  icon: "01"
                },
                {
                  title: "Personal Breakthrough",
                  desc: "Identify limiting beliefs and rewrite your narrative for a life of freedom.",
                  icon: "02"
                },
                {
                  title: "Holistic Wellness",
                  desc: "Align your physical, mental, and spiritual health for sustainable energy.",
                  icon: "03"
                }
              ].map((service, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="bg-white p-10 rounded-[2rem] shadow-sm border border-stone-100 transition-all hover:shadow-xl group"
                >
                  <span className="text-6xl font-serif text-stone-100 group-hover:text-brand-primary/10 transition-colors block mb-6">{service.icon}</span>
                  <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
                  <p className="text-stone-600 mb-8 leading-relaxed">{service.desc}</p>
                  <button className="text-brand-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                    Learn More <ArrowRight size={16} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-32 bg-brand-primary text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative">
            <Quote className="absolute top-0 left-0 text-white/10 w-40 h-40 -translate-x-1/2 -translate-y-1/2" />
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Voices of Transformation</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12">
              {[
                {
                  text: "Working with Aura changed my entire perspective on what's possible. I went from feeling stuck to launching my dream business in 6 months.",
                  author: "Michael Chen",
                  role: "Tech Entrepreneur"
                },
                {
                  text: "The depth of insight and empathy I found here is unmatched. It's not just coaching; it's a profound personal evolution.",
                  author: "Elena Rodriguez",
                  role: "Creative Director"
                }
              ].map((t, i) => (
                <div key={i} className="bg-white/5 p-12 rounded-[2rem] border border-white/10 backdrop-blur-sm">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="white" />)}
                  </div>
                  <p className="text-xl font-serif italic mb-8 leading-relaxed">"{t.text}"</p>
                  <div>
                    <p className="font-semibold">{t.author}</p>
                    <p className="text-sm text-white/60">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-32 px-6">
          <div className="max-w-3xl mx-auto bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-stone-100">
            <div className="p-12 md:p-16">
              <h2 className="text-4xl font-serif text-center mb-4">Ready to Begin?</h2>
              <p className="text-stone-600 text-center mb-12">Book your free 30-minute discovery call today. No pressure, just clarity.</p>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Full Name</label>
                    <input type="text" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-primary/20" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Email Address</label>
                    <input type="email" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-primary/20" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-stone-400">What are you looking to achieve?</label>
                  <textarea rows={4} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-primary/20" placeholder="Tell us a bit about your goals..."></textarea>
                </div>
                <button className="w-full bg-brand-primary text-white py-4 rounded-xl text-lg font-semibold hover:bg-brand-primary/90 transition-all shadow-lg shadow-brand-primary/20">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-white rounded-full" />
                <span className="font-serif text-2xl font-semibold tracking-tight">Aura</span>
              </div>
              <p className="text-stone-400 max-w-sm leading-relaxed">
                Empowering individuals to live lives of purpose, clarity, and intentionality through expert coaching and holistic guidance.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-6 uppercase tracking-widest text-xs opacity-50">Quick Links</h4>
              <ul className="space-y-4 text-stone-400">
                <li><a href="#" className="hover:text-white transition-colors">Programs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">About Sarah</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Resources</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6 uppercase tracking-widest text-xs opacity-50">Social</h4>
              <ul className="space-y-4 text-stone-400">
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Podcast</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:row justify-between items-center gap-4 text-sm text-stone-500">
            <p>© 2024 Aura Life Coaching. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Chat Widget */}
      <ChatWidget />
    </div>
  );
}
