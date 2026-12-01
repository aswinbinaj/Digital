import { Sparkles, GitMerge, Zap, TrendingUp } from "lucide-react";

export default function WhyUs() {
  const points = [
    {
      title: "No Fragmented Pipelines",
      description: "When copywriters, developers, and ad managers don't talk, campaigns break. We write your code and write your ads in the same room so they run as one cohesive unit.",
      icon: GitMerge,
    },
    {
      title: "Sync'd Design & Intent",
      description: "Your landing page layout adapts instantly to match your Meta and Google Ad campaign hooks. No generic themes — only custom-tailored user paths that convert.",
      icon: Sparkles,
    },
    {
      title: "Frictionless Velocity",
      description: "Zero Slack channels to coordinate, zero finger-pointing between agency teams. You get a direct growth partner working on your entire customer acquisition funnel.",
      icon: Zap,
    },
    {
      title: "Revenue-First Reporting",
      description: "We don't hide behind 'impressions' or 'engagement rate' metrics. If our custom systems and campaigns aren't generating pipeline and checkout completions, we adjust.",
      icon: TrendingUp,
    },
  ];

  return (
    <section id="why-us" className="py-24 border-t border-border bg-background relative">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Top Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          <div className="lg:col-span-6">
            <span className="font-mono text-xs text-accent uppercase tracking-widest block mb-3">
              WHY ASHEX DIGITAL
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-text">
              One connected partner. <br />
              Not five freelancers.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pt-8">
            <p className="font-sans text-base md:text-lg text-muted leading-relaxed">
              Managing developers who don&apos;t understand ads, and ad managers who can&apos;t 
              write code is a recipe for stalled growth. Ashex Digital acts as your complete 
              technical and marketing engineering partner. We build the engine and drive the traffic.
            </p>
          </div>
        </div>

        {/* Feature columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((point) => {
            const Icon = point.icon;
            return (
              <div 
                key={point.title}
                className="flex flex-col justify-between p-6 border-l border-border hover:border-accent transition-colors duration-300 pl-6"
              >
                <div>
                  <div className="text-accent mb-6">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-sans text-lg font-bold text-text mb-3">
                    {point.title}
                  </h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
