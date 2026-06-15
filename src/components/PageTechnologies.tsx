import React from "react";
import { Cpu, Atom, Compass, Shield, Code2, Layers, FileCode, Server, Activity, Coins, Database, FileText, ShoppingBag, Users, HardDrive, FolderHeart, CloudLightning, Terminal, RefreshCw, GitMerge } from "lucide-react";
import { TECH_CATEGORIES } from "../data";

export default function PageTechnologies() {
  const [activeTab, setActiveTab] = React.useState("all");

  const getTechIcon = (iconName: string) => {
    switch (iconName) {
      case "Atom": return <Atom className="h-5 w-5 text-brand-blue" />;
      case "Compass": return <Compass className="h-5 w-5 text-indigo-500" />;
      case "Shield": return <Shield className="h-5 w-5 text-sky-500" />;
      case "Code2": return <Code2 className="h-5 w-5 text-amber-500" />;
      case "Layers": return <Layers className="h-5 w-5 text-emerald-500" />;
      case "FileCode": return <FileCode className="h-5 w-5 text-rose-500" />;
      case "Server": return <Server className="h-5 w-5 text-green-600" />;
      case "Activity": return <Activity className="h-5 w-5 text-cyan-600" />;
      case "Coins": return <Coins className="h-5 w-5 text-red-500" />;
      case "Database": return <Database className="h-5 w-5 text-blue-600" />;
      case "FileText": return <FileText className="h-5 w-5 text-sky-600" />;
      case "ShoppingBag": return <ShoppingBag className="h-5 w-5 text-emerald-600" />;
      case "Users": return <Users className="h-5 w-5 text-orange-500" />;
      case "HardDrive": return <HardDrive className="h-5 w-5 text-amber-600" />;
      case "FolderHeart": return <FolderHeart className="h-5 w-5 text-indigo-600" />;
      case "CloudLightning": return <CloudLightning className="h-5 w-5 text-orange-400" />;
      case "Terminal": return <Terminal className="h-5 w-5 text-slate-500" />;
      case "RefreshCw": return <RefreshCw className="h-5 w-5 text-violet-500" />;
      case "GitMerge": return <GitMerge className="h-5 w-5 text-pink-500" />;
      default: return <Cpu className="h-5 w-5" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Expert": return "bg-emerald-500 text-white dark:bg-emerald-500/20 dark:text-emerald-400";
      case "Advanced": return "bg-brand-blue text-white dark:bg-brand-blue/20 dark:text-blue-405";
      case "Proficient": return "bg-slate-400 text-slate-900 dark:bg-slate-800 dark:text-slate-350";
      default: return "";
    }
  };

  const getVisualGaugePercent = (level: string) => {
    switch (level) {
      case "Expert": return "w-full";
      case "Advanced": return "w-[85%]";
      case "Proficient": return "w-[70%]";
      default: return "w-[50%]";
    }
  };

  return (
    <div id="technologies-page-container" className="animate-fade-in font-sans">
      
      {/* 1. Header Hero Area */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 py-16 md:py-20 border-b border-slate-205 dark:border-slate-900 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.11] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4 relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
            <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
            <span>ENGINEERING STACK</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
            Our Enterprise Technology Stack
          </h1>
          <p className="text-base sm:text-lg text-slate-655 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            We operate exclusively within robust, standardized frameworks. No heavy pre-made builders, just optimal frontend libraries, secure APIs, and scaled DevOps automation.
          </p>
        </div>
      </section>

      {/* 2. Structured Display & Bento Grid Filters */}
      <section className="relative py-16 bg-white dark:bg-slate-900 transition-colors">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Quick Tab selectors for desktop & mobile */}
          <div className="flex overflow-x-auto gap-2.5 border-b border-slate-100 dark:border-slate-850 pb-5 mb-10 scrollbar-none">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-5 py-2.5 rounded-full font-display text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap border ${
                activeTab === "all"
                  ? "bg-brand-blue text-white border-brand-blue shadow-md"
                  : "bg-slate-50 dark:bg-slate-955 text-slate-600 dark:text-slate-450 border-slate-205 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              All Categories
            </button>
            {TECH_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-5 py-2.5 rounded-full font-display text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap border ${
                  activeTab === cat.id
                    ? "bg-brand-blue text-white border-brand-blue shadow-md"
                    : "bg-slate-50 dark:bg-slate-955 text-slate-600 dark:text-slate-455 border-slate-205 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-805"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Main Grid display map */}
          <div className="space-y-16">
            {TECH_CATEGORIES.filter((cat) => activeTab === "all" || cat.id === activeTab).map((category) => (
              <div key={category.id} className="space-y-6">
                
                {/* Category Header Title */}
                <div className="flex items-center space-x-3.5 border-l-4 border-brand-blue pl-4">
                  <h2 className="font-display font-black text-xl text-slate-900 dark:text-white uppercase tracking-wider leading-none">
                    {category.title}
                  </h2>
                  <span className="text-[10px] font-mono px-2 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 font-bold uppercase">
                    {category.items.length} Techs
                  </span>
                </div>

                {/* Sub Technology list mapping */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((tech, idx) => (
                    <div 
                      key={idx}
                      className="p-6 rounded-3xl bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-md border border-slate-205 dark:border-slate-850 hover:border-brand-blue/30 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-900/5 duration-305 transition-all"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl shadow-xs border border-slate-200/40 dark:border-slate-800/40">
                          {getTechIcon(tech.iconName)}
                        </div>

                        {/* Experience Level Badge */}
                        <span className={`px-2.5 py-1 rounded-xl text-[9px] font-mono tracking-wider uppercase font-bold leading-none ${getLevelColor(tech.experienceLevel)}`}>
                          {tech.experienceLevel}
                        </span>
                      </div>

                      {/* Info Words */}
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2 leading-none">
                        {tech.name}
                      </h3>
                      <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed mb-6">
                        {tech.description}
                      </p>

                      {/* Visual Skill Level Slider representation */}
                      <div className="space-y-1.5 pt-4 border-t border-slate-200/50 dark:border-slate-855/50">
                        <div className="flex justify-between items-center text-[9px] font-mono">
                          <span className="text-slate-400">DEPTH CAPABILITY</span>
                          <span className="text-brand-blue dark:text-brand-cyan font-bold">
                            {tech.experienceLevel === "Expert" ? "99%" : tech.experienceLevel === "Advanced" ? "88%" : "75%"}
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-250 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div className={`h-full bg-brand-blue rounded-full ${getVisualGaugePercent(tech.experienceLevel)}`}></div>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
