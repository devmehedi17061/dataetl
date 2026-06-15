import React from "react";
import { ArrowRight, CheckCircle2, Target, Eye, Trophy, ShieldAlert, Award, Sparkles, Linkedin, Github, Twitter, Scissors, Lock, Gauge, FileSignature } from "lucide-react";
import { TEAM, ACHIEVEMENTS, TRUST_REASONS } from "../data";

export default function PageAbout() {
  return (
    <div id="about-page" className="animate-fade-in font-sans">
      
      {/* 1. Header Hero block */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 py-16 md:py-20 border-b border-slate-200 dark:border-slate-900 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.11] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4 relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
            <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
            <span>WHO WE ARE</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
            Architecting the Future of Web Systems
          </h1>
          <p className="text-base sm:text-lg text-slate-650 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            We are a compact, passionate crew of full-stack engineers, cloud architects, and premium visual designers dedicated to delivering elite digital software.
          </p>
        </div>
      </section>

      {/* 2. Story Narrative Section */}
      <section className="relative py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Story Words Left */}
            <div className="lg:col-span-12 lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
                <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
                <span>OUR STORY</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                Born out of a simple frustration: Overly bloated and slow code templates.
              </h2>
              
              <div className="space-y-4 text-sm text-slate-650 dark:text-slate-400 leading-relaxed font-sans">
                <p>
                  ApexDigital was founded in 2021 by Lead Technologist Mehedi Hasan. Recognizing that ready-made visual builders and template packs were loading down modern mobile client experiences with thousands of useless lines of CSS and bulky plugins, he set out to build a streamlined agency.
                </p>
                <p>
                  Our goal was straightforward: Code clean, elegant, modular systems using modern React core frameworks, strict TypeScript, and secure PostgreSQL configurations. Free of dependencies that compromise security, our corporate clients saw their speed scores improve directly to perfect metrics.
                </p>
                <p>
                  Today, ApexDigital is trusted by enterprises around the globe. From medical consult portals to heavy-volume e-commerce nodes, we continue to prioritize high-fidelity code quality, deep-dive speed tuning, and exceptional UX design.
                </p>
              </div>

              {/* Achievements highlight block */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-brand-blue/10 text-brand-blue">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs text-slate-900 dark:text-white font-mono uppercase tracking-wider">Awarded Top Agency</h4>
                    <p className="text-[10px] text-slate-450 mt-0.5">Best Custom Web App Developer</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs text-slate-900 dark:text-white font-mono uppercase tracking-wider">100% Retention</h4>
                    <p className="text-[10px] text-slate-450 mt-0.5">Long-term product alliances</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Grid Column Right */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-205 dark:border-slate-800 bg-slate-100 h-[380px]">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=650"
                  alt="ApexDigital Team Meeting"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Backside abstract glow */}
              <div className="absolute -bottom-4 -right-4 -z-10 w-24 h-24 bg-brand-blue/20 rounded-full blur-2xl" />
            </div>

          </div>
        </div>
      </section>

      {/* 3. Mission & Vision Section */}
      <section className="relative py-20 bg-slate-50 dark:bg-slate-950 border-y border-slate-200 dark:border-slate-900 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.08] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Mission Card */}
            <div className="p-8 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-205 dark:border-slate-800/80 shadow-md flex items-start space-x-5">
              <div className="p-4 bg-brand-blue/10 dark:bg-brand-blue/20 rounded-2xl text-brand-blue shrink-0">
                <Target className="h-6 w-6" />
              </div>
              <div className="space-y-3">
                <h3 className="font-display font-black text-lg text-slate-900 dark:text-white">Our Mission</h3>
                <p className="text-sm text-slate-650 dark:text-slate-400 leading-relaxed">
                  To eliminate digital bloat by engineering custom web solutions, single page applications, and secure cloud integrations. We empower companies to scale effortlessly, boost user conversions, and maintain perfect interface control.
                </p>
              </div>
            </div>

            {/* Vision Card */}
            <div className="p-8 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-205 dark:border-slate-800/80 shadow-md flex items-start space-x-5">
              <div className="p-4 bg-brand-cyan/10 dark:bg-brand-cyan/20 rounded-2xl text-brand-cyan shrink-0">
                <Eye className="h-6 w-6" />
              </div>
              <div className="space-y-3">
                <h3 className="font-display font-black text-lg text-slate-900 dark:text-white">Our Vision</h3>
                <p className="text-sm text-slate-650 dark:text-slate-400 leading-relaxed">
                  To lead the global service ecosystem towards client-first headless architectures, clean static pipelines, and bulletproof security. We project a web that feels instant, runs on serverless structures, and remains completely reliable under load.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Core Values bento grid */}
      <section className="relative py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
              <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
              <span>STANDARDS OF ENGAGEMENT</span>
            </div>
            <h2 className="font-display text-3xl font-black text-slate-900 dark:text-white tracking-tight">Our Core Agency Values</h2>
            <p className="text-sm text-slate-655 dark:text-slate-400">These shared values drive our internal engineering checks, daily communication rules, and client milestones:</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { title: "No Templated Presets", desc: "No visual drag-and-drop builders, no bloated template dependencies. We write pure, scalable components directly in clean files.", icon: Scissors },
              { title: "Security and Privacy First", desc: "Every API endpoint is protected with JWT/OAuth middleware, form input sanitation, origin restrictions, and SSL database links.", icon: Lock },
              { title: "Performant Loading Guarantee", desc: "We actively optimize media, implement lazy division scripts, and leverage micro-caching so users load actions in under 1 second.", icon: Gauge },
              { title: "Clear, Upfront Estimates", desc: "Detailed requirements mapping out every phase. We deliver on-budget and on-schedule, keeping you in complete alignment.", icon: FileSignature }
            ].map((v, i) => (
              <div key={i} className="p-6 rounded-3xl bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-md border border-slate-205 dark:border-slate-850 space-y-4 shadow-sm hover:scale-[1.02] duration-305 transition-all">
                <div className="p-3 bg-brand-blue/5 dark:bg-brand-blue/15 text-brand-blue rounded-xl w-fit">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">{v.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Team Section */}
      <section className="relative py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.09] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
              <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
              <span>EXPERT TEAM</span>
            </div>
            <h2 className="font-display text-3xl font-black text-slate-900 dark:text-white tracking-tight">Meet the Engineers</h2>
            <p className="text-sm text-slate-655 dark:text-slate-400">We are builders dedicated to handcrafting lightweight systems with perfect responsiveness:</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member) => (
              <div key={member.id} className="group rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800/85 hover:border-brand-blue/30 shadow-md hover:shadow-2xl hover:shadow-blue-950/5 dark:hover:shadow-none duration-300 transition-all">
                
                {/* Team member portrait */}
                <div className="h-56 relative overflow-hidden bg-slate-250">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Social media icons layer on hover */}
                  <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    {member.linkedin && (
                      <a href={member.linkedin} className="p-2 rounded-full bg-white text-slate-800 hover:bg-brand-blue hover:text-white transition-all scale-90 group-hover:scale-100 duration-205 shadow">
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                    {member.github && (
                      <a href={member.github} className="p-2 rounded-full bg-white text-slate-800 hover:bg-brand-blue hover:text-white transition-all scale-90 group-hover:scale-100 duration-205 shadow">
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    {member.twitter && (
                      <a href={member.twitter} className="p-2 rounded-full bg-white text-slate-800 hover:bg-brand-blue hover:text-white transition-all scale-90 group-hover:scale-100 duration-205 shadow">
                        <Twitter className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Team member written info */}
                <div className="p-6">
                  <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-1 leading-none">
                    {member.name}
                  </h3>
                  <p className="text-[10px] font-mono uppercase tracking-wider font-bold text-brand-blue mb-4">
                    {member.role}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Company Achievements Timeline */}
      <section className="relative py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
              <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
              <span>TIMELINE</span>
            </div>
            <h2 className="font-display text-3xl font-black text-slate-900 dark:text-white tracking-tight">Our Journey &amp; Milestones</h2>
            <p className="text-sm text-slate-655 dark:text-slate-450">How we grew our custom code standards and support desk since our genesis in 2021:</p>
          </div>

          {/* Interactive Timeline layout */}
          <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 sm:ml-6 space-y-12">
            {ACHIEVEMENTS.map((item, idx) => (
              <div key={idx} className="relative pl-8 group">
                
                {/* Center marker bullet */}
                <div className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-white dark:bg-slate-950 border-4 border-brand-blue group-hover:scale-125 transition-all duration-250"></div>
                
                {/* Year tag */}
                <span className="inline-block px-2.5 py-1 rounded bg-brand-blue/10 text-brand-blue font-mono text-xs font-bold mb-2">
                  {item.year}
                </span>

                <h3 className="font-display font-black text-lg text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-650 dark:text-slate-400 max-w-2xl leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. Why clients trust us */}
      <section className="relative py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-250 dark:border-slate-900 transition-colors duration-300 animate-fade-in">
        <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.09] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
              <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
              <span>CLIENT COVENRY</span>
            </div>
            <h2 className="font-display text-3xl font-black text-slate-900 dark:text-white tracking-tight">Why Longterm Clients Trust Us</h2>
            <p className="text-sm text-slate-655 dark:text-slate-450">It is not just about writing code; it is about absolute engineering integrity:</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TRUST_REASONS.map((reason, idx) => (
              <div key={idx} className="p-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-3xl border border-slate-205 dark:border-slate-800 shadow-md flex items-start space-x-4">
                <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl shrink-0 mt-0.5">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-xs text-slate-650 dark:text-slate-405 leading-relaxed">
                    {reason.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
