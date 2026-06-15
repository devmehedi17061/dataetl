import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PageHome from "./components/PageHome";
import PageAbout from "./components/PageAbout";
import PageServices from "./components/PageServices";
import PageTechnologies from "./components/PageTechnologies";
import PagePortfolio from "./components/PagePortfolio";
import PageContact from "./components/PageContact";

export default function App() {
  const [activePage, setActivePage] = useState<string>("home");
  const [prefilledService, setPrefilledService] = useState<string>("");

  // Theme Management (Light and Dark mode support)
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("apex-agency-theme");
    return saved === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    localStorage.setItem("apex-agency-theme", theme);
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("theme-light");
      root.classList.add("theme-dark");
    } else {
      root.classList.remove("dark");
      root.classList.remove("theme-dark");
      root.classList.add("theme-light");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Navigates directly with scroll recovery
  const navigateTo = (pageId: string) => {
    setActivePage(pageId);
    setPrefilledService("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Pre-fills form scope from services spec buttons
  const navigateWithPrefill = (serviceTitle: string) => {
    setPrefilledService(serviceTitle);
    setActivePage("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Dynamic Page Switcher
  const renderActivePage = () => {
    switch (activePage) {
      case "home":
        return <PageHome onNavigate={navigateTo} />;
      case "about":
        return <PageAbout />;
      case "services":
        return <PageServices onSelectServiceAndContact={navigateWithPrefill} />;
      case "technologies":
        return <PageTechnologies />;
      case "portfolio":
        return <PagePortfolio />;
      case "contact":
        return <PageContact prefilledScope={prefilledService} />;
      default:
        return <PageHome onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* Top Banner Header */}
      <Header 
        activePage={activePage} 
        setActivePage={setActivePage} 
        theme={theme} 
        toggleTheme={toggleTheme} 
      />

      {/* Main Structural Body area */}
      <main className="flex-grow">
        {renderActivePage()}
      </main>

      {/* Bottom Footer Section */}
      <Footer setActivePage={setActivePage} />

    </div>
  );
}
