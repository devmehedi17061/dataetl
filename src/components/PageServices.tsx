import React from "react";
import { Search, CheckCircle2, Star, ArrowRight, ShieldCheck, Zap, Code, ShoppingBag, CreditCard, Smartphone, Cpu, Cloud, HelpCircle } from "lucide-react";
import { SERVICES } from "../data";

interface PageServicesProps {
  onSelectServiceAndContact: (serviceTitle: string) => void;
}

export default function PageServices({ onSelectServiceAndContact }: PageServicesProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeTab, setActiveTab] = React.useState("all");

  const categories = [
    { id: "all", label: "All Capabilities" },
    { id: "Web Apps", label: "Web Portals" },
    { id: "E-Commerce", label: "E-Commerce" },
    { id: "System Bridges", label: "APIs & Bridges" },
    { id: "Infrastructure", label: "DevOps & Cloud" },
    { id: "Ongoing Success", label: "Active Support" }
  ];

  const filteredServices = SERVICES.filter((service) => {
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === "all" || service.tag === activeTab;
    return matchesSearch && matchesTab;
  });

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "Code": return <Code className="h-5 w-5" />;
      case "Zap": return <Zap className="h-5 w-5" />;
      case "FileLayout": return <Code className="h-5 w-5" />;
      case "ShoppingBag": return <ShoppingBag className="h-5 w-5" />;
      case "CreditCard": return <CreditCard className="h-5 w-5" />;
      case "Smartphone": return <Smartphone className="h-5 w-5" />;
      case "Cpu": return <Cpu className="h-5 w-5" />;
      case "Cloud": return <Cloud className="h-5 w-5" />;
      default: return <ShieldCheck className="h-5 w-5" />;
    }
  };

  return (
    <div id="services-page-container" className="animate-fade-in font-sans">
      
      {/* 1. Header Hero Panel */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 py-16 md:py-20 border-b border-slate-205 dark:border-slate-900 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.11] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
            <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
            <span>AGENCY CAPABILITIES</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
            Our Custom Software Engineering Stack
          </h1>
          <p className="text-base sm:text-lg text-slate-655 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            From single page applications requiring sub-millisecond response rates to customized headless stores and automated DevOps deployment channels.
          </p>

          {/* Interactive Live Search Block */}
          <div className="relative w-full max-w-md mx-auto pt-2.5 shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 mt-2.5">
              <Search className="h-4.5 w-4.5" />
            </div>
            <input
              type="text"
              id="service-search-input"
              placeholder="Search specs (Next.js, API, Stripe, JWT)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white dark:bg-slate-900 text-slate-850 dark:text-slate-100 border border-slate-250 dark:border-slate-800 text-sm focus:outline-none focus:border-brand-blue transition-all placeholder-slate-400 dark:placeholder-slate-500"
            />
          </div>
        </div>
      </section>

      {/* 2. Interactive Navigation tabs bar */}
      <section className="bg-white/90 dark:bg-slate-900/95 backdrop-blur-md py-4 border-b border-slate-150 dark:border-slate-850 sticky top-[72px] z-30 transition-colors shadow-sm">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto scrollbar-none">
          <div className="flex space-x-2.5 md:justify-center min-w-[700px] md:min-w-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4.5 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider font-mono transition-all border ${
                  (activeTab === cat.id || (cat.id === "all" && activeTab === "all"))
                    ? "bg-brand-blue text-white border-brand-blue shadow-md"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-450 border-slate-205 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Main Services specifications list */}
      <section className="relative py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {filteredServices.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="p-4 bg-slate-200 dark:bg-slate-900 rounded-full w-fit mx-auto text-slate-500">
                <HelpCircle className="h-8 w-8" />
              </div>
              <p className="text-slate-500 dark:text-slate-450 font-mono text-xs uppercase tracking-wider">No specific capability matched your search query</p>
              <button 
                onClick={() => { setSearchQuery(""); setActiveTab("all"); }}
                className="text-brand-blue font-bold hover:underline text-sm"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {filteredServices.map((service) => (
                <div 
                  key={service.id}
                  id={`service-card-${service.id}`}
                  className="flex flex-col justify-between p-8 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-205 dark:border-slate-800 hover:shadow-2xl hover:shadow-blue-900/5 dark:hover:shadow-none transition-all duration-300"
                >
                  {/* Top Bar with Icon & Tag */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-3 bg-brand-blue/10 dark:bg-brand-blue/15 text-brand-blue rounded-xl">
                        {getServiceIcon(service.iconName)}
                      </div>
                      <span className="text-[10px] font-mono font-bold tracking-widest uppercase bg-slate-50 dark:bg-slate-950 px-3 py-1 rounded-xl text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-850">
                        {service.tag}
                      </span>
                    </div>

                    {/* Titles */}
                    <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white mb-3">
                      {service.title}
                    </h2>
                    <p className="text-slate-650 dark:text-slate-400 text-sm leading-relaxed mb-6">
                      {service.fullDescription}
                    </p>

                    {/* Features & Benefits grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 pt-6 border-t border-slate-100 dark:border-slate-850">
                      
                      {/* Features */}
                      <div>
                        <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-400 mb-3.5 flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4 text-brand-blue" /> Key Features
                        </h4>
                        <ul className="space-y-2.5">
                          {service.features.map((feat, fIdx) => (
                            <li key={fIdx} className="text-xs text-slate-650 dark:text-slate-350 leading-snug flex items-start gap-2">
                              <span className="text-brand-blue font-semibold shrink-0">◇</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Benefits */}
                      <div>
                        <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-400 mb-3.5 flex items-center gap-1.5">
                          <Star className="h-4 w-4 text-emerald-500" /> Client Benefits
                        </h4>
                        <ul className="space-y-2.5">
                          {service.benefits.map((ben, bIdx) => (
                            <li key={bIdx} className="text-xs text-slate-655 dark:text-slate-355 leading-snug flex items-start gap-2">
                              <span className="text-emerald-500 shrink-0">✔</span>
                              <span>{ben}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>
                  </div>

                  {/* CTA button */}
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-850">
                    <button
                      onClick={() => onSelectServiceAndContact(service.title)}
                      className="w-full py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-brand-blue dark:hover:bg-brand-blue dark:hover:text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all hover:scale-105 shadow-md shadow-slate-150/40 dark:shadow-none flex items-center justify-center gap-2 select-none"
                    >
                      <span>Inquire About {service.title}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <p className="text-[10px] text-center text-slate-400 dark:text-slate-500 mt-2.5 font-mono">
                      Estimated requirements delivery: 2-3 business days
                    </p>
                  </div>

                </div>
              ))}
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
