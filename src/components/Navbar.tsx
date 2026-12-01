"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Why Us", href: "#why-us" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? "bg-background/80 backdrop-blur-md py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Brand: Icon Mark + Wordmark */}
            <a
              href="#"
              onClick={() => setIsOpen(false)}
              className="flex items-center space-x-2.5 group"
            >
              <span className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center group-hover:border-accent/50 transition-colors duration-200">
                <svg className="w-5 h-5 transition-transform duration-200 group-hover:scale-105" viewBox="0 0 32 32" fill="none">
                  <path d="M16 3.5L27 9.8V22.2L16 28.5L5 22.2V9.8L16 3.5Z" stroke="#26262A" strokeWidth="1.5" fill="#141417"/>
                  <path d="M10 21.5L16 9.5L22 21.5" stroke="#F5F5F0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12.2 17.5H19.8" stroke="#C6FF3D" strokeWidth="2.6" strokeLinecap="round"/>
                </svg>
              </span>
              <div className="flex items-center space-x-1.5">
                <span className="font-display text-2xl md:text-3xl font-bold tracking-wider text-text uppercase group-hover:text-white transition-colors">
                  ASHEX
                </span>
                <span className="font-display text-2xl md:text-3xl font-bold tracking-wider text-accent uppercase">
                  DIGITAL
                </span>
              </div>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-sans text-sm font-medium text-muted hover:text-text transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Desktop CTA Button */}
            <div className="hidden md:block">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 py-2.5 font-sans text-sm font-bold bg-accent text-background rounded-none hover:opacity-95 transition-all duration-200 glow-accent transform hover:-translate-y-[1px]"
              >
                Get Started
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="text-text hover:text-accent p-1 transition-colors"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-30 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-40 w-full max-w-xs bg-background border-l border-border px-6 py-24 transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? "translate-x-0 pointer-events-auto" : "translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col space-y-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-sans text-lg font-bold text-muted hover:text-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full text-center px-5 py-3 font-sans font-bold bg-accent text-background rounded-none hover:opacity-90 transition-all glow-accent"
          >
            Get Started
          </a>
        </div>
      </div>
    </>
  );
}
