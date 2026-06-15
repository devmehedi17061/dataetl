import React from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Building2, UserCheck, AlertCircle, Sparkles, X } from "lucide-react";
import { ContactMessage } from "../types";

interface PageContactProps {
  prefilledScope: string;
}

export default function PageContact({ prefilledScope }: PageContactProps) {
  // Form State
  const [formData, setFormData] = React.useState<ContactMessage>({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });

  const [selectedService, setSelectedService] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState("");
  const [showSuccess, setShowSuccess] = React.useState(false);

  // Prefill when specified from services CTA
  React.useEffect(() => {
    if (prefilledScope) {
      setSelectedService(prefilledScope);
      setFormData((prev) => ({
        ...prev,
        message: `Hello ApexDigital, I am interested in inquiring about your [${prefilledScope}] services. Let's arrange a consultation to draft some performance specifications.`
      }));
    }
  }, [prefilledScope]);

  const serviceOptions = [
    "Custom Web Development",
    "SPA Development (React / Next.js)",
    "WordPress Development",
    "Shopify E-commerce Development",
    "Tailored Enterprise Solutions",
    "Mobile App Development",
    "API Development & Bridges",
    "Cloud Infrastructure & DevOps",
    "24/7 Monitoring & Support",
    "General Consultation / Strategy"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Basic Validation Rules
    if (!formData.name.trim()) {
      setErrorMsg("Please provide your full identity name.");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMsg("Please provide an authentication-ready valid email address.");
      return;
    }
    if (!formData.message.trim() || formData.message.length < 15) {
      setErrorMsg("Please include a brief message detailing your specifications request (min 15 characters).");
      return;
    }

    setLoading(true);

    // Simulate Server-side verification pipeline delay
    setTimeout(() => {
      setLoading(false);
      setShowSuccess(true);
      
      // Store local copy as reference
      localStorage.setItem("contact_request_recorded", JSON.stringify({
        ...formData,
        chosenService: selectedService,
        recordedTimestamp: new Date().toISOString()
      }));

      // Flush fields
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: ""
      });
      setSelectedService("");
    }, 1200);
  };

  return (
    <div id="contact-page-container" className="animate-fade-in font-sans">
      
      {/* 1. Interactive Header Hero banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 py-16 md:py-20 border-b border-slate-205 dark:border-slate-900 transition-colors duration-300">
        <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.11] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4 relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
            <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
            <span>CONTACT CENTER</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
            Schedule a Free Technical Consultation
          </h1>
          <p className="text-base sm:text-lg text-slate-655 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Fill out our specifications form below. Our lead software architect Mehedi Hasan typically responds with a preliminary feature roadmap in under 24 business hours.
          </p>
        </div>
      </section>

      {/* 2. Form & Contacts layout */}
      <section className="relative py-20 bg-white dark:bg-slate-900 transition-colors duration-305">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact Words Left */}
            <div className="lg:col-span-12 lg:col-span-5 space-y-8">
              
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
                  <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
                  <span>APEX HQ</span>
                </div>
                <h2 className="font-display text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                  Let's engineer solutions together.
                </h2>
                <p className="text-sm text-slate-650 dark:text-slate-405 leading-relaxed font-sans">
                  Have active speed constraints, bulky database structures, or outdated visual profiles? Meet with our lead engineers in San Francisco or arrange a secure video stream briefing.
                </p>
              </div>

              {/* Direct links list */}
              <div className="space-y-6">
                
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-brand-blue/10 rounded-xl text-brand-blue shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Corporate Headquarters</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">100 Pine Street, Suite 1200</p>
                    <p className="text-xs text-slate-400">San Francisco, CA 94111 USA</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-brand-blue/10 rounded-xl text-brand-blue shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Email Communications</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">For general inquiries:</p>
                    <a href="mailto:hello@apexdigital.com" className="text-xs text-brand-blue dark:text-brand-cyan hover:underline font-mono">hello@apexdigital.com</a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-brand-blue/10 rounded-xl text-brand-blue shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Direct Hotline Desk</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Support &amp; Emergency response:</p>
                    <a href="tel:+14155550199" className="text-xs text-brand-blue dark:text-brand-cyan hover:underline font-mono">+1 (415) 555-0199</a>
                  </div>
                </div>

              </div>

              {/* Verified Badge info */}
              <div className="p-5 rounded-3xl bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-md border border-slate-200/60 dark:border-slate-800 flex items-center space-x-3.5 shadow-sm">
                <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-500">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="font-display font-bold text-xs text-slate-900 dark:text-white leading-none mb-1">GDPR &amp; HIPAA Compliant</h5>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">All submissions are fully encrypted and zero tracking cookies logged.</p>
                </div>
              </div>

            </div>

            {/* Interactive Form Right */}
            <div className="lg:col-span-12 lg:col-span-7">
              <div className="p-8 rounded-3xl bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-md border border-slate-205 dark:border-slate-800 shadow-md relative">
                
                {/* Visual Section title */}
                <h3 className="font-display font-black text-lg text-slate-900 dark:text-white mb-6">
                  Select Specifications Inquiry
                </h3>

                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    
                    {/* Name Input */}
                    <div className="space-y-1.5">
                      <label htmlFor="form-name" className="block text-[9px] font-mono font-bold uppercase text-slate-450">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        id="form-name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-805 text-sm focus:outline-none focus:border-brand-blue transition-all"
                        placeholder="John Doe"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="space-y-1.5">
                      <label htmlFor="form-email" className="block text-[9px] font-mono font-bold uppercase text-slate-455">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        id="form-email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-805 text-sm focus:outline-none focus:border-brand-blue transition-all"
                        placeholder="john@company.com"
                      />
                    </div>

                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    
                    {/* Phone Input */}
                    <div className="space-y-1.5">
                      <label htmlFor="form-phone" className="block text-[9px] font-mono font-bold uppercase text-slate-455">Phone Mobile</label>
                      <input
                        type="tel"
                        name="phone"
                        id="form-phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-805 text-sm focus:outline-none focus:border-brand-blue transition-all"
                        placeholder="+1 (555) 019-988"
                      />
                    </div>

                    {/* Company Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="form-company" className="block text-[9px] font-mono font-bold uppercase text-slate-455">Company Name</label>
                      <input
                        type="text"
                        name="company"
                        id="form-company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-805 text-sm focus:outline-none focus:border-brand-blue transition-all"
                        placeholder="Acme Enterprise Inc."
                      />
                    </div>

                  </div>

                  {/* Dropdown service selector */}
                  <div className="space-y-1.5">
                    <label htmlFor="service-select" className="block text-[9px] font-mono font-bold uppercase text-slate-455">Primary Capability Target</label>
                    <select
                      id="service-select"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-brand-blue transition-all"
                    >
                      <option value="">-- Choose capability area --</option>
                      {serviceOptions.map((opt, i) => (
                        <option key={i} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message Input */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-message" className="block text-[9px] font-mono font-bold uppercase text-slate-455">Brief Specifications Requirement Brief *</label>
                    <textarea
                      name="message"
                      id="form-message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-brand-blue transition-all resize-none"
                      placeholder="Draft features, deadline constraints, and outline current tech issues..."
                    />
                  </div>

                  {/* Error Prompt block */}
                  {errorMsg && (
                    <div className="p-4 rounded-2xl bg-rose-500/10 text-rose-500 text-xs font-mono flex items-center gap-2">
                      <AlertCircle className="h-4.5 w-4.5 animate-pulse" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div>
                    <button
                      type="submit"
                      id="contact-form-submit"
                      disabled={loading || showSuccess}
                      className="w-full py-4 bg-brand-blue hover:bg-blue-600 text-white font-bold rounded-full text-xs uppercase tracking-widest transition-all hover:scale-105 shadow-xl shadow-blue-900/10 flex items-center justify-center gap-2 cursor-pointer select-none"
                    >
                      {loading ? (
                        <span>Simulating Verification...</span>
                      ) : (
                        <>
                          <span>Submit Request Specification</span>
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                    <p className="text-[10px] text-center text-slate-400 mt-2.5 font-mono">
                      Security Verification: Encrypted connection active
                    </p>
                  </div>

                </form>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Office Location & Google Map embed Block */}
      <section className="relative bg-slate-100 dark:bg-slate-950 transition-colors border-t border-slate-200/55 dark:border-slate-850">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07] sleek-dot-grid pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-brand-blue dark:text-brand-cyan rounded-full text-xs font-bold uppercase tracking-wider mb-2 w-fit border border-blue-100/50 dark:border-blue-900/30">
              <span className="w-2 h-2 bg-brand-blue dark:bg-brand-cyan rounded-full"></span>
              <span>MAP ACCESS</span>
            </div>
            <h2 className="font-display font-black text-2xl text-slate-900 dark:text-white mt-1 tracking-tight">Our San Francisco Headquarters Office</h2>
            <p className="text-xs text-slate-500 mt-2 font-mono">100 Pine Street, Suite 1200, San Francisco, CA 94111</p>
          </div>

          {/* Map Frame wrapper component */}
          <div className="rounded-3xl overflow-hidden border border-slate-205 dark:border-slate-800 shadow-2xl h-96 relative">
            <iframe
              id="google-maps-iframe-embed"
              title="ApexDigital headquarters location"
              src="https://maps.google.com/maps?q=100%20Pine%20Street,%20San%20Francisco,%20CA%20USA&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer"
            ></iframe>
          </div>

        </div>
      </section>

      {/* 4. Success Pop Modal */}
      {showSuccess && (
        <div 
          id="success-alert-modal"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
        >
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-205 dark:border-slate-800 text-center space-y-6 relative animate-scale-up shadow-2xl">
            <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-full w-fit mx-auto">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            
            <div className="space-y-2">
              <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">
                Specifications Submitted!
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Thank you! Your specifications draft has been successfully cataloged and fully secure-sent to lead architect <span className="font-semibold text-brand-blue">Mehedi Hasan</span>.
              </p>
              <p className="text-[10px] font-mono text-emerald-500 uppercase font-bold pt-1 flex items-center justify-center gap-1">
                <Sparkles className="h-3.5 w-3.5" /> Fast-Check recorded successfully
              </p>
            </div>

            <button
              onClick={() => setShowSuccess(false)}
              className="w-full py-3.5 bg-slate-950 dark:bg-white text-white dark:text-slate-900 hover:bg-brand-blue dark:hover:bg-brand-blue dark:hover:text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all"
            >
              Back to Contact
            </button>
            
            <button
              onClick={() => setShowSuccess(false)}
              className="absolute top-2 right-4 p-1.5 text-slate-450 hover:text-slate-650"
              aria-label="Close dialog"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
