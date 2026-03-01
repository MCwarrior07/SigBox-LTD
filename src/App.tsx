/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Train, 
  ShieldCheck, 
  Wrench, 
  Globe, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight, 
  Menu, 
  X, 
  Cpu, 
  Settings, 
  Zap, 
  ArrowRight 
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Training Units', href: '#units' },
    { name: 'Locations', href: '#locations' },
    { name: 'Process', href: '#process' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-4">
            <div className="relative group cursor-pointer">
              <div className="border-2 border-slate-900 px-3 py-1 relative overflow-hidden">
                <span className="text-2xl font-black tracking-tighter text-slate-900">SIGBOX</span>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-rail-orange" />
              </div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-xs font-black text-slate-500 hover:text-rail-blue transition-colors uppercase tracking-[0.2em]"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" className="px-6 py-3 bg-slate-900 text-white rounded-sm font-black text-[10px] uppercase tracking-[0.2em] hover:bg-rail-blue transition-all shadow-lg shadow-slate-900/10">
              Contact Us
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-900">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white border-b border-slate-200 shadow-xl"
          >
            <div className="px-4 py-8 space-y-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)} 
                  className="block text-sm font-black text-slate-900 uppercase tracking-[0.2em]"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay = 0 }: { icon: any, title: string, description: string, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    viewport={{ once: true }}
    className="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm card-hover"
  >
    <div className="w-12 h-12 bg-rail-blue/5 rounded-xl flex items-center justify-center mb-6">
      <Icon className="w-6 h-6 text-rail-blue" />
    </div>
    <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </motion.div>
);

const TechnicalSchematic = ({ type }: { type: string }) => {
  return (
    <div className="w-full h-full bg-slate-900 relative overflow-hidden flex items-center justify-center p-8">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:20px_20px]" />
      
      {type === 'relay' && (
        <svg viewBox="0 0 200 200" className="w-full h-full text-rail-orange opacity-80">
          <rect x="40" y="20" width="120" height="160" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="40" y1="60" x2="160" y2="60" stroke="currentColor" strokeWidth="1" strokeDasharray="4 2" />
          <line x1="40" y1="100" x2="160" y2="100" stroke="currentColor" strokeWidth="1" strokeDasharray="4 2" />
          <line x1="40" y1="140" x2="160" y2="140" stroke="currentColor" strokeWidth="1" strokeDasharray="4 2" />
          <circle cx="70" cy="40" r="5" fill="currentColor" />
          <circle cx="130" cy="40" r="5" fill="currentColor" />
          <path d="M70 80 L130 80 L100 120 Z" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="85" y="150" width="30" height="10" fill="currentColor" />
        </svg>
      )}

      {type === 'ssi' && (
        <svg viewBox="0 0 200 200" className="w-full h-full text-emerald-500 opacity-80">
          <rect x="30" y="40" width="140" height="120" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="50" y="60" width="100" height="40" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="60" cy="80" r="3" fill="currentColor" />
          <circle cx="80" cy="80" r="3" fill="currentColor" />
          <circle cx="100" cy="80" r="3" fill="currentColor" />
          <rect x="50" y="110" width="20" height="30" fill="currentColor" opacity="0.5" />
          <rect x="80" y="110" width="20" height="30" fill="currentColor" opacity="0.5" />
          <rect x="110" y="110" width="20" height="30" fill="currentColor" opacity="0.5" />
          <rect x="140" y="110" width="10" height="30" fill="currentColor" opacity="0.5" />
        </svg>
      )}

      {type === 'rri' && (
        <svg viewBox="0 0 200 200" className="w-full h-full text-rail-blue opacity-80">
          <path d="M20 100 L180 100" stroke="currentColor" strokeWidth="4" />
          <path d="M60 100 L100 60 L140 60" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M100 100 L140 140 L180 140" stroke="currentColor" strokeWidth="2" fill="none" />
          <circle cx="60" cy="100" r="6" fill="white" stroke="currentColor" strokeWidth="2" />
          <circle cx="140" cy="60" r="6" fill="white" stroke="currentColor" strokeWidth="2" />
          <circle cx="180" cy="140" r="6" fill="white" stroke="currentColor" strokeWidth="2" />
          <rect x="90" y="75" width="20" height="10" fill="currentColor" transform="rotate(-45 100 80)" />
        </svg>
      )}
    </div>
  );
};

const UKMap = () => {
  const locations = [
    { name: 'London', x: 145, y: 175 },
    { name: 'Birmingham', x: 125, y: 155 },
    { name: 'Manchester', x: 120, y: 135 },
    { name: 'Glasgow', x: 100, y: 75 },
    { name: 'Belfast', x: 60, y: 110 },
    { name: 'Cardiff', x: 105, y: 170 },
    { name: 'Newcastle', x: 135, y: 110 },
  ];

  return (
    <div className="relative w-full max-w-xl mx-auto aspect-[3/4] bg-slate-100 rounded-3xl border border-slate-200 shadow-inner overflow-hidden flex items-center justify-center">
      <svg viewBox="0 0 200 250" className="w-full h-full p-12">
        {/* Detailed UK Outline */}
        <path 
          d="M100,20 L105,25 L110,22 L115,30 L112,40 L105,45 L95,40 L85,50 L82,65 L75,75 L65,85 L58,100 L65,115 L75,110 L85,120 L100,110 L115,115 L125,105 L135,115 L145,110 L155,120 L150,135 L160,150 L155,165 L165,180 L155,195 L145,210 L130,220 L115,230 L100,235 L85,230 L75,220 L85,205 L75,190 L85,175 L75,160 L65,170 L55,160 L45,170 L35,160 L45,145 L35,130 L45,115 L35,100 L45,85 L35,70 L45,55 L55,45 L65,35 L75,25 Z" 
          fill="#cbd5e1" 
          stroke="#475569" 
          strokeWidth="1.5"
        />
        {/* Northern Ireland */}
        <path 
          d="M55,95 L65,100 L60,115 L45,120 L40,105 Z" 
          fill="#cbd5e1" 
          stroke="#475569" 
          strokeWidth="1.5"
        />
        
        {/* Location Markers */}
        {locations.map((loc, i) => (
          <motion.g 
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <circle cx={loc.x} cy={loc.y} r="3" fill="#f27d26" />
            <circle cx={loc.x} cy={loc.y} r="6" fill="#f27d26" opacity="0.3" className="animate-ping" />
          </motion.g>
        ))}
      </svg>
      
      <div className="absolute top-8 left-8">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 bg-rail-orange rounded-full" />
          <span className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">Live Units</span>
        </div>
      </div>
    </div>
  );
};

const ProductCard = ({ title, type, features, schematicType }: { title: string, type: string, features: string[], schematicType: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    className="group bg-white rounded-3xl border border-slate-200 overflow-hidden flex flex-col shadow-sm card-hover"
  >
    <div className="aspect-video relative overflow-hidden bg-slate-900">
      <TechnicalSchematic type={schematicType} />
      <div className="absolute top-4 left-4">
        <span className="px-2 py-1 bg-rail-orange text-white text-[9px] font-black uppercase tracking-widest rounded">
          {type}
        </span>
      </div>
    </div>
    
    <div className="p-8 flex-grow flex flex-col">
      <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{title}</h3>
      <ul className="space-y-3 mb-8 flex-grow">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-3 text-slate-600 text-sm font-medium">
            <div className="mt-1 w-1.5 h-1.5 bg-rail-blue rounded-full flex-shrink-0" />
            {f}
          </li>
        ))}
      </ul>
      <button className="w-full py-3 bg-slate-50 border border-slate-200 text-slate-900 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-rail-blue hover:text-white hover:border-rail-blue transition-all group/btn flex items-center justify-center gap-2">
        Technical Specs <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </div>
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white">
        <div className="absolute inset-0 -z-10 opacity-[0.05] pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
        
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-3 px-3 py-1 bg-slate-900 text-white text-[9px] font-black uppercase tracking-[0.3em] mb-8">
                <Zap className="w-3 h-3 text-rail-orange" />
                Engineering Standard v2.0
              </div>
              <h1 className="text-7xl md:text-9xl font-black text-slate-900 leading-[0.85] mb-8 tracking-tighter">
                RAILWAY <br />
                <span className="text-rail-orange">SIGNALLING</span> <br />
                UNITS.
              </h1>
              <p className="text-lg text-slate-500 mb-10 leading-relaxed max-w-lg font-bold">
                Premium training hardware designed, built, and tested in the UK. Setting the global standard for signalling education.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-10 py-5 bg-slate-900 text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-rail-blue transition-all">
                  Explore Units
                </button>
                <button className="px-10 py-5 bg-white text-slate-900 border-2 border-slate-900 font-black text-[10px] uppercase tracking-[0.2em] hover:bg-slate-900 hover:text-white transition-all">
                  View Locations
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative aspect-square bg-slate-900 rounded-sm overflow-hidden shadow-2xl border-[12px] border-slate-100">
                <TechnicalSchematic type="relay" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-1 bg-rail-orange" />
                    <span className="text-[9px] font-black text-white uppercase tracking-[0.4em]">Schematic Ref: 7333</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Training Units Section */}
      <section id="units" className="bg-slate-50 py-24">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div className="max-w-2xl">
              <h2 className="text-xs font-black text-rail-orange uppercase tracking-[0.4em] mb-4">Hardware Catalog</h2>
              <p className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">Training Units.</p>
            </div>
            <p className="text-slate-500 font-medium max-w-xs text-sm">
              Standard and bespoke units designed for every signalling generation, from legacy to digital.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProductCard 
              title="Relay Interlocking"
              type="Legacy"
              schematicType="relay"
              features={["Full Q-Style Relay Racks", "Fault Injection Panels", "Real-world Wiring Layouts", "Certified Safety Standards"]}
            />
            <ProductCard 
              title="SSI Training Suite"
              type="Digital"
              schematicType="ssi"
              features={["Solid State Interlocking", "Data Link Simulation", "Diagnostic Tool Integration", "Network Rail Compliant"]}
            />
            <ProductCard 
              title="RRI Simulator"
              type="Hybrid"
              schematicType="rri"
              features={["Route Setting Panels", "Point Control Simulation", "Aspect Sequence Testing", "Modular Expansion Support"]}
            />
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section id="locations" className="bg-white py-24 border-y border-slate-100">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-xs font-black text-rail-blue uppercase tracking-[0.4em] mb-4">Global Reach</h2>
              <h3 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tighter leading-none">UK & Overseas <br />Deployment.</h3>
              <p className="text-lg text-slate-500 mb-10 leading-relaxed font-medium">
                Our training units are currently operational in major rail training centers across the United Kingdom and internationally. We provide full logistics and on-site commissioning.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-3xl font-black text-rail-blue mb-1 tracking-tight">150+</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Units Deployed</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-rail-blue mb-1 tracking-tight">12</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Countries</p>
                </div>
              </div>
            </div>
            
            <UKMap />
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="bg-rail-slate text-white py-24">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-xs font-black text-rail-orange uppercase tracking-[0.4em] mb-4">Our Methodology</h2>
            <p className="text-4xl md:text-6xl font-black tracking-tighter">The Process.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-12">
            {[
              { step: '01', title: 'Design', desc: 'Bespoke CAD engineering tailored to your training syllabus.' },
              { step: '02', title: 'Build', desc: 'Precision assembly using industrial-grade components.' },
              { step: '03', title: 'Test', desc: 'Rigorous FAT testing to ensure 100% reliability.' },
              { step: '04', title: 'Deliver', desc: 'Global shipping and expert on-site commissioning.' }
            ].map((item, i) => (
              <div key={i} className="relative">
                <span className="text-6xl font-black text-white/5 absolute -top-8 -left-4">{item.step}</span>
                <h4 className="text-xl font-black mb-4 relative z-10">{item.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="bg-slate-50 py-24">
        <div className="section-container">
          <div className="text-center mb-20">
            <h2 className="text-xs font-black text-rail-blue uppercase tracking-[0.4em] mb-4">Testimonials</h2>
            <p className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">Trusted by Industry.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: 'Senior Engineer', org: 'Network Rail', text: 'The training units provided by SIGBOX have transformed our apprentice program. The build quality is exceptional and the fault injection capabilities are invaluable.' },
              { name: 'Training Manager', org: 'Global Rail Group', text: 'SIGBOX delivered three custom SSI suites on a very tight timeline. Their technical support during commissioning was first-class.' }
            ].map((rev, i) => (
              <div key={i} className="p-10 bg-white rounded-3xl border border-slate-200 shadow-sm">
                <p className="text-lg text-slate-600 italic mb-8 font-medium">"{rev.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-rail-blue/10 rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-rail-blue" />
                  </div>
                  <div>
                    <p className="font-black text-slate-900 text-sm uppercase tracking-wider">{rev.name}</p>
                    <p className="text-[10px] font-bold text-rail-orange uppercase tracking-widest">{rev.org}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-white py-24">
        <div className="section-container">
          <div className="bg-rail-blue rounded-[3rem] p-8 md:p-20 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:30px_30px]" />
            </div>
            
            <div className="grid lg:grid-cols-2 gap-20 relative z-10">
              <div>
                <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-none">Get in <br />Touch.</h2>
                <p className="text-xl text-blue-100 mb-12 leading-relaxed font-medium">
                  Discuss your training requirements with our engineering specialists.
                </p>
                
                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mb-1">Email Us</p>
                      <p className="text-xl font-bold">enquiries@sigbox.co.uk</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mb-1">Call Us</p>
                      <p className="text-xl font-bold">+44 (0) 123 456 7890</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-3xl p-10 text-slate-900 shadow-2xl">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Name</label>
                      <input type="text" className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rail-blue/20 transition-all font-bold" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Email</label>
                      <input type="email" className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rail-blue/20 transition-all font-bold" placeholder="john@company.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Message</label>
                    <textarea rows={4} className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rail-blue/20 transition-all font-bold" placeholder="How can we help?"></textarea>
                  </div>
                  <button className="w-full py-5 bg-rail-blue text-white rounded-xl font-black text-xs uppercase tracking-[0.3em] hover:bg-rail-blue/90 transition-all shadow-xl shadow-rail-blue/20">
                    Submit Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
        <div className="section-container">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-rail-blue p-1.5 rounded-lg">
                  <Train className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold tracking-tighter text-rail-blue">SIGBOX</span>
              </div>
              <p className="text-slate-500 max-w-sm leading-relaxed">
                Premium railway signalling training units designed, built, tested, and delivered across the UK and overseas. Shaping the future of railway engineering.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Quick Links</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#home" className="hover:text-rail-blue transition-colors">Home</a></li>
                <li><a href="#products" className="hover:text-rail-blue transition-colors">Products</a></li>
                <li><a href="#services" className="hover:text-rail-blue transition-colors">Services</a></li>
                <li><a href="#contact" className="hover:text-rail-blue transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Legal</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-rail-blue transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-rail-blue transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-rail-blue transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">© {new Date().getFullYear()} SIGBOX Ltd. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">Designed in UK</span>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">ISO 9001 Certified</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
