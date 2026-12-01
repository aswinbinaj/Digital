import { Heart, Calendar, ArrowRight, Check } from "lucide-react";

export default function EventWebsites() {
  const packages = [
    {
      tag: "MOST POPULAR",
      title: "Wedding Websites",
      description:
        "Share your story, ceremony schedule, and venue details while collecting digital RSVPs effortlessly on a custom mobile-first page.",
      highlights: [
        "Custom design & countdown",
        "Seamless guest RSVP form",
        "Photo gallery & travel info",
      ],
      badge: "FLAT-RATE PACKAGE",
      icon: Heart,
    },
    {
      tag: "FAST LAUNCH",
      title: "Event & Party Sites",
      description:
        "Launch high-impact pages for engagements, corporate galas, conferences, and private celebrations — built to drive attendance.",
      highlights: [
        "Event agenda & host lineup",
        "Ticket links or guest registration",
        "Live in as little as 5 days",
      ],
      badge: "BUDGET-FRIENDLY",
      icon: Calendar,
    },
  ];

  return (
    <section
      id="event-websites"
      className="py-16 md:py-20 border-t border-border bg-background relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="border border-border bg-[#09090A] p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 space-y-5">
              <span className="font-mono text-xs text-accent uppercase tracking-widest block">
                CUSTOM EVENT PACKAGES
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-text leading-[1.08]">
                Affordable Wedding <br />
                <span className="text-accent">&amp; Event Websites.</span>
              </h2>
              <p className="font-sans text-sm md:text-base text-muted leading-relaxed">
                Launch a custom, mobile-ready website for your wedding, party,
                or special event — complete with digital RSVPs, schedules, and
                photo galleries, without the heavy agency price tag.
              </p>

              <div className="pt-2 flex flex-col items-start gap-3">
                <a
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 font-sans text-sm font-bold bg-accent text-background rounded-none hover:opacity-95 transition-all duration-200 glow-accent transform hover:-translate-y-[1px] whitespace-nowrap"
                >
                  <span>Launch Your Event Site</span>
                  <ArrowRight size={16} className="shrink-0" />
                </a>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted/80">
                  Ready in 5 days • All-inclusive flat rate
                </span>
              </div>
            </div>

            {/* Right Compact Offer Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {packages.map((pkg) => {
                const Icon = pkg.icon;
                return (
                  <div
                    key={pkg.title}
                    className="group relative border border-border bg-background p-6 flex flex-col justify-between transition-all duration-300 hover:border-accent"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="p-2.5 bg-border/20 text-accent group-hover:bg-accent group-hover:text-background transition-all duration-300">
                          <Icon size={18} strokeWidth={1.5} />
                        </div>
                        <span className="font-mono text-[10px] text-accent/80 tracking-wider">
                          {pkg.tag}
                        </span>
                      </div>

                      <h3 className="font-sans text-lg font-bold text-text mb-2 group-hover:text-accent transition-colors duration-300">
                        {pkg.title}
                      </h3>
                      <p className="font-sans text-xs text-muted leading-relaxed mb-5">
                        {pkg.description}
                      </p>

                      <ul className="space-y-2 mb-6">
                        {pkg.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 font-sans text-xs text-text/90"
                          >
                            <Check size={13} className="text-accent shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-border flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-accent tracking-wider uppercase whitespace-nowrap">
                        {pkg.badge}
                      </span>
                      <a
                        href="#contact"
                        className="font-mono text-[10px] text-muted hover:text-accent uppercase tracking-wider transition-colors whitespace-nowrap"
                      >
                        Get Started →
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
