import {
  Globe,
  Settings,
  ShoppingBag,
  Cpu,
  Search,
  Megaphone,
  Target,
  Smartphone,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "01",
      title: "Custom Websites",
      description: "Bespoke, high-performance, SEO-optimized digital platforms built from scratch for maximum conversions.",
      icon: Globe,
    },
    {
      id: "02",
      title: "WordPress Development",
      description: "Custom themes, plugin integrations, and secure, easy-to-manage editorial content structures.",
      icon: Settings,
    },
    {
      id: "03",
      title: "Shopify Development",
      description: "End-to-end e-commerce configurations, bespoke theme templates, checkout optimizations, and API integrations.",
      icon: ShoppingBag,
    },
    {
      id: "04",
      title: "Custom Software",
      description: "Bespoke internal dashboards, databases, web applications, and workflow automations tailored to your operations.",
      icon: Cpu,
    },
    {
      id: "05",
      title: "App Development",
      description: "Native and cross-platform mobile apps for iOS and Android built with React Native, integrated with your backends.",
      icon: Smartphone,
    },
    {
      id: "06",
      title: "SEO Optimization",
      description: "Deep technical audits, content strategies, semantic structures, and local SEO to drive high-intent organic traffic.",
      icon: Search,
    },
    {
      id: "07",
      title: "Meta Ads",
      description: "High-impact creatives, audience funnels, A/B testing, and conversion tracking on Facebook and Instagram.",
      icon: Megaphone,
    },
    {
      id: "08",
      title: "Google Ads",
      description: "Search and Display network optimizations, precise keyword bidding, and high-conversion landing page flows.",
      icon: Target,
    },
  ];

  return (
    <section id="services" className="py-24 border-t border-border bg-[#09090A] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-xs text-accent uppercase tracking-widest block mb-3">
            WHAT WE BUILD &amp; SCALE
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-text">
            Unified Services <br />
            For direct growth.
          </h2>
          <p className="font-sans text-base md:text-lg text-muted mt-4">
            We don&apos;t build parts and leave you to glue them together. We configure 
            your online storefront, drive targeted buyers, and optimize search engine 
            visibility under a single marketing and engineering partner.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const IconComponent = service.icon;
            
            return (
              <div
                key={service.title}
                className="group relative border border-border bg-background/50 p-8 md:p-10 transition-all duration-300 hover:border-accent"
              >
                {/* Card Icon */}
                <div className="flex items-center mb-8">
                  <div className="p-3 bg-border/20 text-accent group-hover:bg-accent group-hover:text-background transition-all duration-300">
                    <IconComponent size={22} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-sans text-xl font-bold text-text mb-3 group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="font-sans text-sm text-muted leading-relaxed">
                  {service.description}
                </p>

                {/* Subtle border glow asset */}
                <div className="absolute top-0 right-0 w-0 h-[1px] bg-accent transition-all duration-500 group-hover:w-full" />
                <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
