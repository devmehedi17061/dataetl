import React from "react";
import { ArrowRight, ChevronLeft, ChevronRight, CheckCircle2, Star, ShieldCheck, Flame, HeartHandshake, Eye, Rocket, Trophy, Briefcase } from "lucide-react";
import { SERVICES, PROJECTS, TRUST_REASONS } from "../data";
import * as Icons from "lucide-react";

interface PageHomeProps {
  onNavigate: (page: string) => void;
}

export default function PageHome({ onNavigate }: PageHomeProps) {
  // Testimonials state controls
  const [activeTestimonial, setActiveTestimonial] = React.useState(0);

  const testimonials = [
    {
      name: "Marcus Aurelius",
      title: "Chief Innovation Officer, Vanguard Apparel",
      review: "ApexDigital completely rebuilt our legacy e-commerce system into a clean headless Hydrogen channel. Our load times dropped from 4 seconds to instantaneous, which instantly translated to a solid 24% boost in customer sales. Highly recommend Mehedi Hasan and his technical team!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Claire de Lune",
      title: "Product VP, PrimeHealth Group",
      review: "The custom patient SPA they coded for us is incredibly polished. Medical data security, real-time consultation feeds, and responsive charts function with flawless reliability. Outstanding compliance frameworks and responsive layout design.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Sven Goren",
      title: "Technical Director, Helios Energy",
      review: "Handling millions of database writes from 50,000+ solar grids daily was melting our old database servers. ApexDigital designed a serverless AWS API pipeline that cut our platform costs in half while guaranteeing flawless telemetry uptime.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150"
    }
  ];

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Maps custom dynamic icon strings to actual Lucide component symbols
  const renderItemIcon = (iconName: string) => {
    switch (iconName) {
      case "Code": return <Icons.Code className="h-6 w-6 text-brand-blue" />;
      case "Zap": return <Icons.Zap className="h-6 w-6 text-brand-blue" />;
      case "FileLayout": return <Icons.FileText className="h-6 w-6 text-brand-blue" />;
      case "ShoppingBag": return <Icons.ShoppingBag className="h-6 w-6 text-brand-blue" />;
      case "CreditCard": return <Icons.CreditCard className="h-6 w-6 text-brand-blue" />;
      case "Smartphone": return <Icons.Smartphone className="h-6 w-6 text-brand-blue" />;
      case "Cpu": return <Icons.Cpu className="h-6 w-6 text-brand-blue" />;
      case "Cloud": return <Icons.Cloud className="h-6 w-6 text-brand-blue" />;
      default: return <Icons.ShieldCheck className="h-6 w-6 text-brand-blue" />;
    }
  };

  const stats = [
    { value: "150+", label: "Projects Completed", icon: Trophy, detail: "Successful digital transformations" },
    { value: "45+", label: "Active Enterprise Clients", icon: Briefcase, detail: "Longterm corporate partners" },
    { value: "99.99%", label: "System Uptime Guaranteed", icon: ShieldCheck, detail: "Indestructible infrastructure setups" },
    { value: "48ms", label: "Average API Response Time", icon: Flame, detail: "Optimized server query speeds" }
  ];

  return (
    <div id="home-page-container" className="animate-fade-in font-sans">
      
      {/* 1. Hero Dynamic Screen Banner */}
      <section 
        id="hero-header-section"
        className="relative overflow-hidden bg-gradient-to-br from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 pt-20 pb-24 md:pt-28 md:pb-36 transition-colors duration-300"
      >
        {/* Sleek Dot Grid Backdrop Layer */}
        <div className="absolute inset-0 opacity-[0.06] dark:opacity-[0.12] sleek-dot-grid pointer-events-none" />

        {/* Soft Background Blur Blobs */}
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-blue/10 dark:bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/10 w-80 h-80 bg-brand-cyan/10 dark:bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
                <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
                <span>ENTERPRISE WEB &amp; SPA SPECIALISTS</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight">
                Transforming Ideas into{" "}
                <span className="text-brand-blue">Scalable</span> Digital Solutions
              </h1>
              
              <p className="text-base sm:text-lg text-slate-650 dark:text-slate-350 leading-relaxed max-w-xl">
                We design and engineer tailored digital products, high-velocity single-page applications, custom e-commerce channels, and clean, modular cloud environments that load in milliseconds and grow seamlessly with your customer volume.
              </p>

              {/* Action CTC Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  id="hero-get-started"
                  onClick={() => onNavigate("contact")}
                  className="px-8 py-4 bg-brand-blue text-white font-bold rounded-full shadow-xl shadow-blue-200 dark:shadow-none hover:scale-105 hover:bg-blue-700 transition-all text-center flex items-center justify-center gap-2 select-none"
                >
                  <span>Get Started Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  id="hero-free-consultation"
                  onClick={() => onNavigate("contact")}
                  className="px-8 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-bold rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-105 transition-all shadow-lg shadow-slate-150/50 dark:shadow-none text-center select-none"
                >
                  Request a Free Consultation
                </button>
              </div>

              {/* Highlight Badges */}
              <div className="grid grid-cols-3 border-t border-slate-200 dark:border-slate-850 pt-8 gap-4">
                <div>
                  <h4 className="font-display font-bold text-slate-950 dark:text-white text-xl">100%</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Custom Code (No Bloat)</p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-950 dark:text-white text-xl">Sub-1s</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Target Core Load Time</p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-950 dark:text-white text-xl">24/7</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">System Monitoring Desk</p>
                </div>
              </div>

            </div>

            {/* Hero Right Visuals representing clean architectural layers */}
            <div className="lg:col-span-5 relative mt-8 lg:mt-0">
              <div className="relative mx-auto max-w-[450px]">
                {/* Visual Glassmorphic code terminal */}
                <div className="overflow-hidden rounded-2xl bg-slate-950 text-slate-350 shadow-2xl border border-slate-800/80 p-5 font-mono text-xs leading-relaxed">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
                    <div className="flex space-x-1.5">
                      <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                      <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                    </div>
                    <span className="text-[10px] text-slate-500">apex-digital-config.ts</span>
                  </div>
                  <div className="space-y-1 text-slate-400">
                    <p className="text-slate-600">// Professional engineering rules</p>
                    <p><span className="text-indigo-400">const</span> agencyProfile = &#123;</p>
                    <p className="pl-4">name: <span className="text-emerald-400">"ApexDigital"</span>,</p>
                    <p className="pl-4">speedScore: <span className="text-amber-400">99</span>,</p>
                    <p className="pl-4">frameworks: [<span className="text-emerald-400">"React"</span>, <span className="text-emerald-400">"Next.js"</span>],</p>
                    <p className="pl-4">noBloatAllowed: <span className="text-amber-400">true</span>,</p>
                    <p className="pl-4">database: <span className="text-emerald-400">"PostgreSQL"</span>,</p>
                    <p className="pl-4">securityLayer: <span className="text-emerald-400">"Strict JWT"</span>,</p>
                    <p>&#125;;</p>
                    <p className="text-slate-600 mt-2">// Automated deployment loop</p>
                    <p><span className="text-pink-400">export async function</span> deployApp() &#123;</p>
                    <p className="pl-4"><span className="text-pink-400">const</span> build = <span className="text-pink-400">await</span> vite.build();</p>
                    <p className="pl-4"><span className="text-pink-400">if</span> (build.isSecure) &#123;</p>
                    <p className="pl-8 text-cyan-400">console.log("Deployed to Cloud Run!");</p>
                    <p className="pl-4">&#125;</p>
                    <p>&#125;</p>
                  </div>
                </div>

                {/* Overlaid floating badge */}
                <div className="absolute -bottom-6 -left-6 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl flex items-center space-x-3 max-w-[200px] animate-bounce-slow">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-500">
                    <Rocket className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="font-display font-bold text-xs text-slate-900 dark:text-white">Continuous Delivery</h5>
                    <p className="text-[10px] text-slate-500">Auto-deploying to active main branch</p>
                  </div>
                </div>

                {/* Behind Glow Circle */}
                <div className="absolute -z-10 -right-4 -top-4 w-40 h-40 bg-brand-cyan/20 rounded-full blur-2xl" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Statistics Counter Section matching Sleek Theme */}
      <section id="statistics-counter-deck" className="bg-slate-50 dark:bg-slate-950 border-y border-slate-200 dark:border-slate-900 py-12 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-slate-250 dark:lg:divide-slate-900">
            {stats.map((stat, i) => (
              <div key={i} className={`flex items-center space-x-4 p-4 rounded-xl transition-all ${i > 0 ? "lg:pl-8" : ""}`}>
                <div className="p-3 bg-brand-blue/15 dark:bg-brand-blue/20 rounded-xl text-brand-blue">
                  <stat.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight leading-none">{stat.value}</h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-405 font-bold uppercase tracking-widest mt-1.5 leading-none">{stat.label}</p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 truncate">{stat.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services Overview Section */}
      <section id="services-overview-deck" className="relative py-20 bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 border-t border-slate-200 dark:border-slate-900 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.09] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
              <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
              <span>EXPERT SPECIALIZATION</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Enterprise IT Capabilities &amp; System Automation
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400">
              We skip heavy builder templates to deliver streamlined code architecture. Explore our core avenues of professional implementation:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 6).map((service) => (
              <div 
                key={service.id} 
                className="group relative p-8 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-205 dark:border-slate-800/80 hover:shadow-2xl hover:shadow-blue-900/10 dark:hover:shadow-none hover:border-brand-blue/30 hover:scale-[1.02] transition-all duration-300"
              >
                {/* Micro Category Tag */}
                <span className="absolute top-6 right-6 text-[10px] font-mono uppercase bg-slate-50 dark:bg-slate-950 px-2.5 py-1 rounded-xl text-slate-500 dark:text-slate-400 font-bold border border-slate-100 dark:border-slate-850">
                  {service.tag}
                </span>

                <div className="p-3 bg-brand-blue/5 dark:bg-brand-blue/15 rounded-xl w-fit text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-all duration-305">
                  {renderItemIcon(service.iconName)}
                </div>

                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-3 group-hover:text-brand-blue transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-sm text-slate-650 dark:text-slate-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="border-t border-slate-100 dark:border-slate-850 pt-4 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 group-hover:text-brand-blue transition-colors uppercase tracking-wider font-mono text-[9px]">
                    View Specifications
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-brand-blue group-hover:translate-x-1.5 transition-all" />
                </div>
                <button 
                  onClick={() => onNavigate("services")}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  aria-label={`Open details of ${service.title}`}
                />
              </div>
            ))}
          </div>

          {/* Centralized See All button in standard Sleek pill form */}
          <div className="mt-14 text-center">
            <button
              onClick={() => onNavigate("services")}
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full border border-slate-300 dark:border-slate-800 hover:border-brand-blue text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 text-xs font-bold uppercase tracking-widest transition-all hover:scale-105 shadow-md shadow-slate-100/50 dark:shadow-none"
            >
              <span>Explore All Capabilities</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section id="why-choose-us-deck" className="relative py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Grid Column Left */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
                <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
                <span>CREATING VALUE</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                Architectural Standards You Can Confidently Bank On
              </h2>
              <p className="text-slate-650 dark:text-slate-400">
                Slow platforms destroy corporate trust. We maintain rigid quality protocols, optimize local bundle assets, write strict server models, and implement perfect security shields across every endpoint.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start space-x-3.5">
                  <div className="p-1 rounded-full bg-emerald-500/10 text-emerald-500 mt-1">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-slate-900 dark:text-white">Lighthouse Performance Checked</h4>
                    <p className="text-xs text-slate-500">Every project undergoes strict speed validation before launching</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3.5">
                  <div className="p-1 rounded-full bg-emerald-505/10 text-emerald-500 mt-1">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-slate-900 dark:text-white">Security-First APIs Declarations</h4>
                    <p className="text-xs text-slate-500">Input sanitization, origin mapping, and strict authorization rules</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  onClick={() => onNavigate("about")}
                  className="px-6 py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-brand-blue dark:hover:bg-brand-blue dark:hover:text-white text-xs font-bold uppercase tracking-widest transition-all inline-flex items-center space-x-2 shadow-md shadow-slate-200/60 dark:shadow-none hover:scale-105"
                >
                  <span>Our About Story</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Why Cards Column Right */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {TRUST_REASONS.map((item, id) => (
                <div key={id} className="p-6 rounded-3xl bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-md border border-slate-200/60 dark:border-slate-800/80 hover:border-brand-blue/30 hover:scale-[1.01] transition-all duration-300 shadow-sm">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-brand-blue/5 dark:bg-brand-blue/15 rounded-xl text-brand-blue font-bold">
                      {id === 0 ? <Icons.PackageCheck className="h-5 w-5" /> : id === 1 ? <Icons.ShieldAlert className="h-5 w-5" /> : id === 2 ? <Icons.Gauge className="h-5 w-5" /> : <Icons.HelpingHand className="h-5 w-5" />}
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">{item.title}</h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 5. Latest Projects Showcase */}
      <section id="featured-portfolio-deck" className="relative py-20 bg-gradient-to-b from-slate-100/30 to-white dark:from-slate-950 dark:to-slate-900 border-t border-slate-205 dark:border-slate-900 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.08] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
                <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
                <span>REAL CASE OUTCOMES</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Engineering Success Milestones
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl">
                Explore how we solved critical database traffic jams, speed limits, and design bottlenecks.
              </p>
            </div>
            
            <button
              onClick={() => onNavigate("portfolio")}
              className="px-6 py-3 rounded-full border border-slate-300 dark:border-slate-800 hover:border-brand-blue text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 text-xs font-bold uppercase tracking-widest transition-all hover:scale-105 shadow-md shadow-slate-100/40 dark:shadow-none"
            >
              <span>View All Case Studies</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROJECTS.slice(0, 3).map((project) => (
              <div 
                key={project.id} 
                className="group flex flex-col h-full rounded-3xl overflow-hidden bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-205 dark:border-slate-800/80 hover:shadow-2xl hover:shadow-blue-900/10 dark:hover:shadow-none transition-all duration-300 cursor-pointer"
                onClick={() => onNavigate("portfolio")}
              >
                {/* Project Image Block */}
                <div className="relative h-48 overflow-hidden bg-slate-200">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-xs text-white font-mono flex items-center gap-1.5 font-bold">
                      <Eye className="h-3.5 w-3.5 text-brand-blue" /> Read Detailed Case Study
                    </span>
                  </div>
                  <span className="absolute top-4 left-4 text-[9px] font-mono font-bold uppercase bg-white/95 dark:bg-slate-900/95 text-slate-800 dark:text-slate-200 px-2.5 py-1 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                    {project.category}
                  </span>
                </div>

                {/* Project Inner Words */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div className="space-y-3">
                    <span className="text-[9px] uppercase tracking-wider font-mono text-slate-400 font-bold">{project.client}</span>
                    <h3 className="font-display font-bold text-base text-slate-900 dark:text-white leading-snug group-hover:text-brand-blue transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Dynamic Metrics Badge bar */}
                  <div className="border-t border-slate-100 dark:border-slate-850 pt-4 mt-6 grid grid-cols-2 gap-2">
                    {project.metrics.slice(0, 2).map((m, idx) => (
                      <div key={idx} className="bg-slate-50 dark:bg-slate-950/40 p-2.5 rounded-2xl border border-slate-100/40 dark:border-slate-800/20">
                        <p className="text-[9px] font-mono text-slate-400 uppercase font-semibold leading-none mb-1.5">{m.label}</p>
                        <p className="text-xs text-brand-blue dark:text-brand-cyan font-black leading-none">{m.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Client Testimonials Slider Section */}
      <section id="testimonials-slider-deck" className="relative py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center flex flex-col items-center space-y-3 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
              <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
              <span>CLIENT FEEDBACK</span>
            </div>
            <h2 className="font-display text-3xl font-black text-slate-900 dark:text-white tracking-tight">What Our Partners Say</h2>
          </div>

          <div className="relative px-4 sm:px-12 py-10 bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-md rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-md">
            {/* Quote design accent */}
            <span className="absolute top-4 left-6 text-7xl font-serif text-brand-blue/10 pointer-events-none select-none">“</span>
            
            {/* Testimonial Active Display */}
            <div className="space-y-6 relative z-10 text-center sm:text-left">
              <div className="flex justify-center sm:justify-start space-x-1">
                {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current text-amber-400" />
                ))}
              </div>
              
              <p className="text-sm sm:text-base md:text-lg italic text-slate-700 dark:text-slate-350 leading-relaxed font-sans">
                "{testimonials[activeTestimonial].review}"
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/65">
                <img
                  src={testimonials[activeTestimonial].avatar}
                  alt={testimonials[activeTestimonial].name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-brand-blue shadow-md"
                />
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-none mb-1">
                    {testimonials[activeTestimonial].name}
                  </h4>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {testimonials[activeTestimonial].title}
                  </p>
                </div>
              </div>
            </div>

            {/* Slider Switch controls */}
            <div className="flex justify-center sm:justify-end gap-3.5 mt-8 sm:mt-0 sm:absolute sm:bottom-10 sm:right-12 z-20">
              <button
                onClick={handlePrevTestimonial}
                className="p-2.5 rounded-full bg-white dark:bg-slate-900 text-slate-650 hover:text-white dark:text-slate-350 hover:bg-brand-blue dark:hover:bg-brand-blue border border-slate-205 dark:border-slate-800 shadow-sm hover:scale-110 active:scale-95 transition-all"
                aria-label="Previous review"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={handleNextTestimonial}
                className="p-2.5 rounded-full bg-white dark:bg-slate-900 text-slate-650 hover:text-white dark:text-slate-350 hover:bg-brand-blue dark:hover:bg-brand-blue border border-slate-205 dark:border-slate-800 shadow-sm hover:scale-110 active:scale-95 transition-all"
                aria-label="Next review"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 7. Contact CTA bottom section */}
      <section 
        id="contact-cta-spotlight" 
        className="relative py-20 overflow-hidden bg-slate-950 text-white transition-colors duration-300 border-t border-slate-900"
      >
        <div className="absolute inset-0 opacity-[0.08] sleek-dot-grid pointer-events-none" />
        
        {/* Abstract pattern circles */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-blue/10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-900/10 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3 pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-900/40 text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-900/30">
            <span className="w-2 h-2 bg-brand-cyan rounded-full"></span>
            <span>COMMITTED COLLABORATION</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-[1.1]">
            Have a blueprint in mind?<br/>Let's design and deploy it together.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Connect directly with lead technologist Mehedi Hasan and our engineering crew to draft feature requirements, speed optimizations, and a crystal-clear implementation quotation today.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4 w-full sm:w-auto">
            <button
              onClick={() => onNavigate("contact")}
              className="w-full sm:w-auto px-8 py-4 bg-brand-blue hover:bg-blue-600 text-white font-bold rounded-full text-xs uppercase tracking-widest transition-all hover:scale-105 shadow-xl shadow-blue-950/20 cursor-pointer select-none"
            >
              Request Free Consultation Quote
            </button>
            <button
              onClick={() => onNavigate("services")}
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-750 text-slate-350 hover:text-white font-bold rounded-full text-xs uppercase tracking-widest transition-all hover:scale-105 cursor-pointer select-none"
            >
              Explore Capabilities
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
