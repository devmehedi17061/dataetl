import React from "react";
import { Sun, Moon, Menu, X, Terminal, Cpu } from "lucide-react";

interface HeaderProps {
  activePage: string;
  setActivePage: (page: string) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export default function Header({ activePage, setActivePage, theme, toggleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "technologies", label: "Technologies" },
    { id: "portfolio", label: "Portfolio" },
    { id: "contact", label: "Contact" }
  ];

  const handleNavClick = (id: string) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header 
      id="main-app-header"
      className="sticky top-0 z-50 transition-colors duration-300 backdrop-blur-md bg-white/90 dark:bg-slate-950/90 border-b border-slate-100 dark:border-slate-900 shadow-sm shadow-slate-100/40 dark:shadow-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Accent matching Sleek Theme */}
          <div 
            id="brand-logo"
            onClick={() => handleNavClick("home")}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-9 h-9 bg-brand-blue rounded-lg flex items-center justify-center shadow-lg shadow-brand-blue/25 transition-all duration-300 group-hover:scale-110 group-hover:rotate-45">
              <div className="w-4 h-4 border-2 border-white rounded-sm rotate-45"></div>
            </div>
            <div>
              <span className="font-display font-black text-xl tracking-tight text-slate-900 dark:text-white select-none">
                Apex<span className="text-brand-blue">Digital</span>
              </span>
              <p className="text-[8px] tracking-widest uppercase font-mono text-slate-400 dark:text-slate-500 font-bold leading-none mt-0.5">IT SERVICES &amp; SPA</p>
            </div>
          </div>

          {/* Desktop Navigation Links - Sleek Theme Style */}
          <nav id="desktop-navigation" className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`py-1 text-xs font-bold uppercase tracking-widest transition-all duration-250 select-none ${
                    isActive 
                      ? "text-brand-blue border-b-2 border-brand-blue font-bold shadow-none"
                      : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white border-b-2 border-transparent hover:border-slate-200 dark:hover:border-slate-800"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Area: Theme Toggle & Consultation Prompt */}
          <div className="hidden md:flex items-center space-x-4">
            
            {/* Theme Toggle Button */}
            <button
              id="theme-toggler"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2.5 rounded-full border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-950 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4 text-amber-400" />
              )}
            </button>

            {/* CTAs in pill round format as per Sleek Theme */}
            <button
              id="cta-consultation"
              onClick={() => handleNavClick("contact")}
              className="px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold uppercase tracking-wider rounded-full hover:bg-brand-blue dark:hover:bg-brand-blue dark:hover:text-white shadow-lg shadow-slate-200/80 dark:shadow-none hover:scale-[1.03] transition-all duration-200"
            >
              Request Consultation
            </button>
          </div>

          {/* Mobile Right Controls: Theme + Menu Trigger */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              id="theme-toggler-mobile"
              onClick={toggleTheme}
              aria-label="Toggle theme mobile"
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === "light" ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-4.5 w-4.5 text-amber-400" />}
            </button>

            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation Backdrop */}
      {mobileMenuOpen && (
        <div 
          id="mobile-drawer-overlay"
          className="fixed inset-0 top-20 z-40 bg-slate-900/40 backdrop-blur-sm md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer Menu Panel */}
      <div
        id="mobile-nav-panel"
        className={`fixed right-0 top-20 bottom-0 z-50 w-full max-w-xs bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 p-6 shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full justify-between pb-12">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-widest font-mono text-slate-400 dark:text-slate-500 font-semibold mb-2">
              NAVIGATION
            </p>
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-link-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between p-3 rounded-xl font-display text-base font-semibold text-left transition-all ${
                      isActive
                        ? "bg-brand-blue text-white shadow-md shadow-brand-blue/10"
                        : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] font-mono opacity-65">0{navItems.indexOf(item) + 1}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-4">
            <button
              id="mobile-cta-consultation"
              onClick={() => handleNavClick("contact")}
              className="w-full py-3.5 rounded-xl bg-brand-blue text-white font-display text-sm font-semibold hover:bg-brand-blue/90 shadow-md shadow-brand-blue/20 transition-all text-center"
            >
              Get Free Consultation
            </button>
            <div className="text-center font-mono text-[10px] text-slate-400 dark:text-slate-600">
              © 2026 APEXDIGITAL AGENCY
            </div>
          </div>
        </div>
      </div>

    </header>
  );
}
