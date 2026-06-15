import React from "react";
import { Search, Eye, Filter, Sparkles, X, Check, Award, ArrowRight, BookOpen } from "lucide-react";
import { PROJECTS, FAQS, BLOG_POSTS } from "../data";
import { Project } from "../types";

export default function PagePortfolio() {
  const [activeTab, setActiveTab] = React.useState("all");
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null);
  const [activeFaq, setActiveFaq] = React.useState<number | null>(null);

  const categories = [
    { id: "all", label: "All Sectors" },
    { id: "SPA Development", label: "SPAs" },
    { id: "E-Commerce", label: "E-Commerce" },
    { id: "Cloud Solutions", label: "DevOps & Cloud" },
    { id: "Custom Web Development", label: "Custom Platforms" }
  ];

  const filteredProjects = PROJECTS.filter((proj) => {
    return activeTab === "all" || proj.category === activeTab;
  });

  return (
    <div id="portfolio-page-container" className="animate-fade-in font-sans">
      
      {/* 1. Header Hero Area */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 py-16 md:py-20 border-b border-slate-205 dark:border-slate-900 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.11] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4 relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
            <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
            <span>CASE HISTORIES</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
            Our Enterprise Portfolio &amp; Case Studies
          </h1>
          <p className="text-base sm:text-lg text-slate-655 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Real software releases engineered to solve tangible speed limitations, compliance locks, and backend transaction failures.
          </p>
        </div>
      </section>

      {/* 2. Interactive Navigation filters */}
      <section className="bg-white/90 dark:bg-slate-900/95 backdrop-blur-md py-4 border-b border-slate-150 dark:border-slate-850 sticky top-[72px] z-30 transition-colors shadow-sm">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto scrollbar-none">
          <div className="flex space-x-2.5 md:justify-center min-w-[700px] md:min-w-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4.5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider font-mono transition-all border ${
                  activeTab === cat.id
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

      {/* Projects Grid Section */}
      <section className="relative py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <div 
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-205 dark:border-slate-800/80 hover:shadow-2xl hover:shadow-blue-900/5 dark:hover:shadow-none transition-all duration-305 cursor-pointer"
              >
                {/* Image layout overlay with trigger */}
                <div className="relative h-64 overflow-hidden bg-slate-200">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Category tag badges */}
                  <span className="absolute top-4 left-4 text-[10px] font-mono font-bold uppercase bg-white/95 dark:bg-slate-950/95 text-slate-800 dark:text-slate-200 border border-slate-200/50 dark:border-slate-850 px-3 py-1 rounded-xl shadow-xs">
                    {project.category}
                  </span>

                  {/* Year tag */}
                  <span className="absolute top-4 right-4 text-[10px] font-mono font-bold bg-brand-blue text-white px-2.5 py-1 rounded-xl shadow-xs">
                    Completed {project.completionYear}
                  </span>

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-all flex items-end p-6">
                    <div className="space-y-1">
                      <p className="text-[10px] font-mono font-bold text-brand-cyan tracking-widest uppercase">CASE PROFILE</p>
                      <h4 className="font-display font-bold text-white text-lg">{project.client}</h4>
                      <p className="text-xs text-slate-300 flex items-center gap-1.5 font-bold pt-1">
                        <Eye className="h-4 w-4 text-brand-blue" /> Expand Detailed Case Review
                      </p>
                    </div>
                  </div>
                </div>

                {/* Words */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-3">
                    <p className="text-[9px] font-mono text-slate-400 font-bold uppercase">{project.role}</p>
                    <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white leading-tight group-hover:text-brand-blue transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* High level metrics preview */}
                  <div className="border-t border-slate-105 dark:border-slate-800 mt-6 pt-4 grid grid-cols-3 gap-2 animate-fade-in">
                    {project.metrics.map((met, mIdx) => (
                      <div key={mIdx} className="bg-slate-50 dark:bg-slate-950 p-2.5 rounded-2xl border border-slate-100 dark:border-slate-850 text-center">
                        <span className="block text-[9px] font-mono text-slate-405 leading-none mb-1.5 uppercase truncate">{met.label}</span>
                        <span className="text-xs font-black text-brand-blue dark:text-brand-cyan font-display leading-none">{met.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Interactive Case Study Specifications modal drawer */}
      {selectedProject && (
        <div 
          id="case-study-modal"
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-205 dark:border-slate-800 max-h-[90vh] overflow-y-auto animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Heading frame photo */}
            <div className="relative h-56 bg-slate-100">
              <img
                src={selectedProject.imageUrl}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-end p-6 md:p-8">
                <div>
                  <span className="px-2.5 py-1 rounded bg-brand-blue text-white font-mono text-[9px] font-bold uppercase tracking-widest">
                    {selectedProject.category}
                  </span>
                  <h2 className="font-display font-bold text-xl md:text-2xl text-white mt-2 leading-tight">
                    {selectedProject.title}
                  </h2>
                </div>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/60 dark:bg-slate-900/50 hover:bg-black/80 text-white transition-all cursor-pointer border border-white/10"
                aria-label="Close details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Scrollable Specifications words */}
            <div className="p-6 md:p-8 space-y-6">
              
              {/* Quick Info bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 text-xs font-mono border border-slate-150 dark:border-slate-850">
                <div>
                  <p className="text-slate-400">CLIENT FOCUS</p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1">{selectedProject.client}</p>
                </div>
                <div>
                  <p className="text-slate-400">AGENCY ROLE</p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1">{selectedProject.role}</p>
                </div>
                <div>
                  <p className="text-slate-400">RELEASE YEAR</p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1">{selectedProject.completionYear}</p>
                </div>
                <div>
                  <p className="text-slate-400">CODE STRUCTURE</p>
                  <p className="font-semibold text-emerald-500 mt-1 flex items-center gap-1.5 font-bold">
                    <Check className="h-3 w-3" /> Fully Verified
                  </p>
                </div>
              </div>

              {/* Case Specifications splits */}
              <div className="space-y-5 text-sm leading-relaxed font-sans text-slate-650 dark:text-slate-350">
                <div>
                  <h4 className="font-display font-black text-xs uppercase tracking-wider text-slate-400 mb-1.5 font-bold">The Challenge Briefly</h4>
                  <p>{selectedProject.fullChallenge}</p>
                </div>
                <div>
                  <h4 className="font-display font-black text-xs uppercase tracking-wider text-slate-400 mb-1.5 font-bold">Our Designed Solution</h4>
                  <p>{selectedProject.fullSolution}</p>
                </div>
                <div>
                  <h4 className="font-display font-black text-xs uppercase tracking-wider text-slate-400 mb-1.5 font-bold">Concrete Outcome Results</h4>
                  <p>{selectedProject.fullResult}</p>
                </div>
              </div>

              {/* Tag Badges */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100 dark:border-slate-850">
                {selectedProject.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-mono text-[9px] font-bold uppercase">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Final specifications metrics card */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-brand-blue/5 to-cyan-500/5 dark:from-brand-blue/15 dark:to-cyan-500/5 border border-brand-blue/10 dark:border-brand-blue/20">
                <p className="text-[10px] uppercase font-mono tracking-widest text-slate-450 font-bold mb-3 flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-brand-blue animate-pulse" /> Certified Performance Metrics
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {selectedProject.metrics.map((m, idx) => (
                    <div key={idx} className="text-center">
                      <p className="text-xs font-black text-brand-blue dark:text-brand-cyan font-display text-base md:text-xl">{m.value}</p>
                      <p className="text-[9px] font-mono text-slate-500 mt-1 truncate">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* 4. Blog Preview Section */}
      <section className="relative py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-150 dark:border-slate-850 transition-colors">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
              <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
              <span>DIGITAL PULSE</span>
            </div>
            <h2 className="font-display text-3xl font-black text-slate-900 dark:text-white tracking-tight">Latest Agency Publications</h2>
            <p className="text-sm text-slate-655 dark:text-slate-400">Our engineering insights and full-stack architecture deep dives posted monthly:</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <div key={post.id} className="group rounded-3xl overflow-hidden bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-205 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="h-48 overflow-hidden relative bg-slate-200">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                    />
                    <span className="absolute bottom-4 left-4 text-[9px] font-mono font-bold uppercase bg-slate-950 text-white px-2.5 py-1 rounded-xl">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6 space-y-3">
                    <p className="text-[9px] font-mono text-slate-405 font-bold uppercase">{post.date} • {post.readTime}</p>
                    <h3 className="font-display font-bold text-base text-slate-900 dark:text-white group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between text-xs font-bold text-brand-blue uppercase tracking-wider font-mono text-[10px]">
                  <span className="hover:underline flex items-center gap-1.5 cursor-pointer">
                    <BookOpen className="h-3.5 w-3.5" /> Read Complete Article
                  </span>
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1.5 transition-all" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. FAQs Section */}
      <section className="relative py-20 bg-white dark:bg-slate-900 border-t border-slate-150 dark:border-slate-850 transition-colors">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
              <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
              <span>FAQS</span>
            </div>
            <h2 className="font-display text-3xl font-black text-slate-900 dark:text-white tracking-tight">Frequently Inquired Areas</h2>
            <p className="text-sm text-slate-655 dark:text-slate-400">Clear specification answers regarding our engineering standards, processes, and tools:</p>
          </div>

          {/* Interactive Accordion FAQs */}
          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx}
                  className="rounded-3xl border border-slate-205 dark:border-slate-800 overflow-hidden bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-md transition-all shadow-sm"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex justify-between items-center font-display font-semibold text-sm sm:text-base text-slate-900 dark:text-white select-none focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    <span className="text-brand-blue font-bold text-xl leading-none">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  <div 
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? "max-h-60 border-t border-slate-200/50 dark:border-slate-800" : "max-h-0"
                    }`}
                  >
                    <p className="p-5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
