"use client";

import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const words = ["WEBSITES.", "ONLINE STORES.", "SEO CAMPAIGNS.", "HIGH-ROI ADS."];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Typewriter logic
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2000); // pause at end of word
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  // Cursor blink logic
  useEffect(() => {
    const interval = setInterval(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-background">
      {/* Background visual accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(198,255,61,0.03),transparent_50%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-[radial-gradient(circle,rgba(38,38,42,0.5),transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow tag in DM Mono */}
          <div className="inline-flex items-center space-x-2 border border-border px-3 py-1 bg-border/20 mb-8 rounded-none">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
              DIGITAL GROWTH PARTNER
            </span>
          </div>

          {/* Catchy headline with typing animation and improved line-height */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight text-text leading-[1.1] uppercase mb-8 min-h-[160px] sm:min-h-[200px] md:min-h-[280px]">
            WE BUILD HIGH-CONVERSION <br />
            <span className="text-accent">
              {words[index].substring(0, subIndex)}
              <span className={`inline-block w-1.5 h-10 md:h-16 ml-1 bg-accent align-middle ${blink ? "opacity-100" : "opacity-0"}`} />
            </span>
          </h1>

          {/* Subheading in Bricolage Grotesque */}
          <p className="font-sans text-lg md:text-xl text-muted max-w-3xl mx-auto leading-relaxed mb-10">
            We are Ashex Digital. We design, engineer, and optimize your entire online acquisition 
            pipeline under one roof. No coordinating five disconnected freelancers, no finger-pointing, 
            and no vanity metrics. Just clean code, targeted traffic, and real sales.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 font-sans text-base font-bold bg-accent text-background rounded-none hover:opacity-95 transition-all duration-200 glow-accent transform hover:-translate-y-[1px]"
            >
              Get in Touch
              <ArrowRight size={18} />
            </a>
            
            <a
              href="#why-us"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 font-sans text-base font-bold bg-transparent text-text border border-border hover:border-accent hover:text-accent transition-all duration-200"
            >
              How We Work
            </a>
          </div>
        </div>

        {/* Trust highlights bottom row */}
        <div className="mt-16 border-t border-border pt-6 flex flex-wrap justify-between gap-6 max-w-4xl mx-auto text-left font-mono text-[10px] uppercase tracking-wider text-muted/60">
          <div>
            <span className="text-accent mr-1.5">•</span> DEDICATED GROWTH PARTNER
          </div>
          <div>
            <span className="text-accent mr-1.5">•</span> BUILT FOR CONVERSIONS &amp; REVENUE
          </div>
          <div>
            <span className="text-accent mr-1.5">•</span> DESIGN + ENGINEERING + MARKETING
          </div>
        </div>
      </div>
    </section>
  );
}
