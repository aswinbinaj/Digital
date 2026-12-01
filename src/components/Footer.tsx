export default function Footer() {
  const currentYear = new Date().getFullYear();

  const servicesList = [
    { name: "Custom Websites", href: "#services" },
    { name: "Wedding & Event Websites", href: "#event-websites" },
    { name: "WordPress Development", href: "#services" },
    { name: "Shopify E-Commerce", href: "#services" },
    { name: "Custom Software", href: "#services" },
    { name: "App Development", href: "#services" },
    { name: "SEO Optimization", href: "#services" },
    { name: "Meta & Google Ads", href: "#services" },
  ];

  const agencyLinks = [
    { name: "Services", href: "#services" },
    { name: "Why Us", href: "#why-us" },
    { name: "Contact / Audit", href: "#contact" },
  ];

  return (
    <footer className="border-t border-border bg-[#09090A] py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Logo Column */}
          <div className="md:col-span-4 space-y-4">
            <a href="#" className="flex items-center space-x-2.5 uppercase group">
              <span className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center group-hover:border-accent/50 transition-colors duration-200">
                <svg className="w-5 h-5 transition-transform duration-200 group-hover:scale-105" viewBox="0 0 32 32" fill="none">
                  <path d="M16 3.5L27 9.8V22.2L16 28.5L5 22.2V9.8L16 3.5Z" stroke="#26262A" strokeWidth="1.5" fill="#141417"/>
                  <path d="M10 21.5L16 9.5L22 21.5" stroke="#F5F5F0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12.2 17.5H19.8" stroke="#C6FF3D" strokeWidth="2.6" strokeLinecap="round"/>
                </svg>
              </span>
              <div className="flex items-center space-x-1.5">
                <span className="font-display text-2xl font-bold tracking-wider text-text group-hover:text-white transition-colors">
                  ASHEX
                </span>
                <span className="font-display text-2xl font-bold tracking-wider text-accent">
                  DIGITAL
                </span>
              </div>
            </a>
            <p className="font-sans text-xs text-muted max-w-sm leading-relaxed">
              We design, build, and optimize digital platforms and marketing campaigns that scale 
              local and e-commerce businesses. One dedicated partner, zero freelance friction.
            </p>
          </div>

          {/* Services Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans text-xs font-bold text-text uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-2">
              {servicesList.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="font-sans text-xs text-muted hover:text-accent transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-sans text-xs font-bold text-text uppercase tracking-wider">
              Agency
            </h4>
            <ul className="space-y-2">
              {agencyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-sans text-xs text-muted hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans text-xs font-bold text-text uppercase tracking-wider">
              Get in Touch
            </h4>
            <ul className="space-y-2 font-sans text-xs text-muted">
              <li>
                <span className="block text-text font-medium">Email:</span>
                <a
                  href="mailto:hello@ashex.in"
                  className="hover:text-accent transition-colors"
                >
                  hello@ashex.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-mono text-[9px] text-muted/50 uppercase tracking-widest">
            © {currentYear} ASHEX DIGITAL. ALL RIGHTS RESERVED.
          </div>
          <div className="flex space-x-6 text-[9px] font-mono text-muted/50 uppercase tracking-widest">
            <a href="#" className="hover:text-accent transition-colors">
              Terms
            </a>
            <span>/</span>
            <a href="#" className="hover:text-accent transition-colors">
              Privacy Policy
            </a>
            <span>/</span>
            <a href="#" className="hover:text-accent transition-colors">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
