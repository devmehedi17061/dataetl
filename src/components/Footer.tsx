import React from "react";
import { Cpu, Mail, Phone, MapPin, Send, CheckCircle2, Linkedin, Github, Twitter, Facebook } from "lucide-react";

interface FooterProps {
  setActivePage: (page: string) => void;
}

export default function Footer({ setActivePage }: FooterProps) {
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorMsg("Please provide a valid email address.");
      return;
    }
    setErrorMsg("");
    setSubscribed(true);
    setEmail("");
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const handlePageLink = (id: string) => {
    setActivePage(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer 
      id="main-app-footer" 
      className="bg-slate-900 border-t border-slate-800 text-slate-400 font-sans"
    >
      {/* Top Newsletter & Banner Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-slate-800">
        <div className="md:flex md:items-center md:justify-between grid grid-cols-1 gap-8">
          <div className="max-w-md">
            <h3 className="font-display text-white text-xl font-bold tracking-tight">
              Get corporate strategies &amp; tech insights
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Subscribe to our monthly newsletter. We send expert technical case files, frontend architecture tips, and no-spam summaries.
            </p>
          </div>
          <div className="w-full max-w-md">
            <form onSubmit={handleSubscribe} className="relative flex flex-col sm:flex-row gap-2">
              <div className="relative flex-grow">
                <input
                  type="email"
                  id="newsletter-email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-850 border border-slate-800 text-white font-sans text-sm focus:outline-none focus:border-brand-blue transition-all placeholder-slate-500"
                  disabled={subscribed}
                />
              </div>
              <button
                type="submit"
                id="newsletter-submit"
                disabled={subscribed}
                className="px-5 py-3 rounded-xl bg-brand-blue hover:bg-brand-blue/90 text-white text-sm font-semibold tracking-wide transition-all shadow-md shadow-brand-blue/10 flex items-center justify-center gap-2 select-none"
              >
                {subscribed ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>Active</span>
                  </>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <Send className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </form>
            {errorMsg && <p className="mt-2 text-[11px] font-mono text-rose-400">{errorMsg}</p>}
            {subscribed && (
              <p className="mt-2 text-xs font-mono text-emerald-400 animate-fade-in">
                Thank you! You have successfully subscribed to ApexDigital insights.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Structural Grid Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Logo Brand Statement Column */}
          <div className="space-y-6">
            <div 
              onClick={() => handlePageLink("home")}
              className="flex items-center space-x-2 cursor-pointer group"
            >
              <div className="p-2 rounded-xl bg-brand-blue text-white shadow-brand-blue/10 shadow-lg">
                <Cpu className="h-5 w-5" />
              </div>
              <span className="font-display font-bold text-2xl text-white select-none">
                Apex<span className="text-brand-blue">Digital</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              We engineer custom Single Page Applications, secure headless storefronts, and cloud architectures for forward-thinking enterprises. Hand-coded solutions optimized for absolute speed, scale, and high search performance.
            </p>
            
            {/* Social Links Panel */}
            <div className="flex space-x-3">
              {[
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Github, href: "#", label: "Github" },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Facebook, href: "#", label: "Facebook" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2.5 rounded-lg bg-slate-800 hover:bg-brand-blue text-slate-300 hover:text-white transition-all transform hover:-translate-y-0.5"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Page Links Column */}
          <div>
            <h4 className="font-display text-white text-sm font-semibold tracking-wider uppercase mb-6">
              Company Navigation
            </h4>
            <ul className="space-y-3.5 text-sm">
              {[
                { id: "home", label: "Home Base Hub" },
                { id: "about", label: "About Our Story" },
                { id: "services", label: "Full Agency Services" },
                { id: "technologies", label: "Interactive Technologies" },
                { id: "portfolio", label: "Case Study Portfolio" },
                { id: "contact", label: "Request Free Audit" }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handlePageLink(link.id)}
                    className="hover:text-brand-blue transition-colors text-left flex items-center space-x-1.5"
                  >
                    <span className="text-[10px] text-brand-blue/70">▶</span>
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services Shortcut Column */}
          <div>
            <h4 className="font-display text-white text-sm font-semibold tracking-wider uppercase mb-6">
              Our Agency Focus
            </h4>
            <ul className="space-y-3.5 text-sm">
              {[
                "Custom SPA Engineering",
                "Next.js Meta-Frameworks",
                "Headless Shopify stores",
                "Automated CI/CD Workflows",
                "AWS/GCP Elastic Cloud",
                "24/7 Monitoring Desk"
              ].map((service, idx) => (
                <li key={idx} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full"></span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h4 className="font-display text-white text-sm font-semibold tracking-wider uppercase mb-6">
              Get in Touch
            </h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-brand-blue shrink-0 mt-0.5" />
                <span>
                  100 Pine Street, Suite 1200<br/>
                  San Francisco, CA 94111 USA
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-brand-blue shrink-0" />
                <span className="font-mono">+1 (415) 555-0199</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-brand-blue shrink-0" />
                <span className="font-mono">hello@apexdigital.com</span>
              </li>
              <li className="text-xs bg-slate-950/60 p-3.5 rounded-lg border border-slate-800 font-mono flex flex-col gap-1">
                <span className="text-[10px] uppercase font-bold text-slate-500">Business Hours:</span>
                <span>Mon – Fri: 9:00 AM – 6:00 PM PST</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Copyright Notice */}
      <div className="bg-slate-950/90 py-6 text-xs text-center border-t border-slate-900 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500">
          <span>© 2026 ApexDigital Agency. All rights reserved.</span>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Work</a>
            <a href="#" className="hover:text-white transition-colors font-semibold text-brand-blue">Mehedi Hasan Dev</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
