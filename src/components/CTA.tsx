"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";

export default function CTA() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    website: "",
    service: "connected-system",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    // Simulate API request
    setTimeout(() => {
      if (form.name && form.email && form.website) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    }, 1200);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 border-t border-border bg-background relative overflow-hidden">
      {/* Background visual accents */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(198,255,61,0.02),transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Get in Touch Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 border border-accent/20 px-3 py-1 bg-accent/5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                GET IN TOUCH
              </span>
            </div>
            
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tight text-text leading-none">
              LET&apos;S TALK <br />
              <span className="text-accent">GROWTH & CODE.</span>
            </h2>
            
            <p className="font-sans text-base md:text-lg text-muted leading-relaxed">
              Have a project in mind? Fill out the form, and our engineering and campaign leads will 
              review your details and get back to you within 24 hours.
            </p>
            
            <div className="pt-4 space-y-3 font-mono text-[10px] uppercase text-muted/80">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-accent" />
                <span>Response rate: Within 24 hours</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-accent" />
                <span>Direct engineer collaboration</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-accent" />
                <span>No pushy sales calls</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-[#09090A] border border-border p-8 md:p-10">
            {status === "success" ? (
              <div className="space-y-6 py-8 text-center flex flex-col items-center">
                <CheckCircle2 className="text-accent" size={48} strokeWidth={1.5} />
                <h3 className="font-sans text-xl font-bold text-text">
                  MESSAGE RECEIVED
                </h3>
                <p className="font-mono text-xs text-muted max-w-md leading-relaxed">
                  Thank you! We&apos;ve received your inquiry and will review your website at{" "}
                  <span className="text-text font-bold">{form.website}</span> and reach out to{" "}
                  <span className="text-text font-bold">{form.email}</span> within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setStatus("idle");
                    setForm({ name: "", email: "", website: "", service: "connected-system", message: "" });
                  }}
                  className="font-mono text-xs text-accent underline hover:text-text transition-colors mt-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="font-mono text-[10px] uppercase text-muted tracking-wider">
                      Name
                    </label>
                    <input
                      required
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Marcus Miller"
                      className="w-full bg-background border border-border px-4 py-3 text-sm text-text focus:outline-none focus:border-accent font-sans transition-colors rounded-none placeholder:text-muted/40"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="font-mono text-[10px] uppercase text-muted tracking-wider">
                      Business Email
                    </label>
                    <input
                      required
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleInputChange}
                      placeholder="e.g. marcus@company.com"
                      className="w-full bg-background border border-border px-4 py-3 text-sm text-text focus:outline-none focus:border-accent font-sans transition-colors rounded-none placeholder:text-muted/40"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Website URL */}
                  <div className="space-y-1.5">
                    <label htmlFor="website" className="font-mono text-[10px] uppercase text-muted tracking-wider">
                      Website URL
                    </label>
                    <input
                      required
                      type="url"
                      id="website"
                      name="website"
                      value={form.website}
                      onChange={handleInputChange}
                      placeholder="e.g. https://company.com"
                      className="w-full bg-background border border-border px-4 py-3 text-sm text-text focus:outline-none focus:border-accent font-sans transition-colors rounded-none placeholder:text-muted/40"
                    />
                  </div>

                  {/* Primary Objective */}
                  <div className="space-y-1.5">
                    <label htmlFor="service" className="font-mono text-[10px] uppercase text-muted tracking-wider">
                      Primary Objective
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleInputChange}
                      className="w-full bg-background border border-border px-4 py-3 text-sm text-text focus:outline-none focus:border-accent font-sans transition-colors rounded-none"
                    >
                      <option value="connected-system">Complete Design & Marketing Setup</option>
                      <option value="custom-web">Custom Websites / Portals</option>
                      <option value="event-website">Wedding & Event Website</option>
                      <option value="shopify">Shopify / E-Commerce</option>
                      <option value="wordpress">WordPress Development</option>
                      <option value="app-dev">iOS & Android App Development</option>
                      <option value="seo">SEO & Local Google Ranking</option>
                      <option value="ads">Meta & Google Paid Ads</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="font-mono text-[10px] uppercase text-muted tracking-wider">
                    How can we help? / Goals
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your project, current traffic, and growth bottlenecks..."
                    className="w-full bg-background border border-border px-4 py-3 text-sm text-text focus:outline-none focus:border-accent font-sans transition-colors rounded-none placeholder:text-muted/40 resize-none"
                  />
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2 text-red-500 font-mono text-[10px] uppercase">
                    <ShieldAlert size={14} />
                    <span>Error: Please fill in all required fields (Name, Email, Website).</span>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 font-sans text-base font-bold bg-accent text-background rounded-none hover:opacity-95 transition-all duration-200 glow-accent disabled:opacity-50"
                >
                  {status === "submitting" ? (
                    "Sending Message..."
                  ) : (
                    <>
                      Send Message
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
