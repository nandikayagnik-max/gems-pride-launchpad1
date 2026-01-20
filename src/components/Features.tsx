import { Award, Gem, Shield, Sparkles } from "lucide-react";

const features = [
  {
    icon: Gem,
    title: "Ethically Sourced",
    description: "Every gemstone is responsibly sourced with full traceability and conflict-free certification.",
  },
  {
    icon: Sparkles,
    title: "Master Craftsmanship",
    description: "Our artisans bring decades of expertise to create pieces of extraordinary beauty.",
  },
  {
    icon: Award,
    title: "Certified Quality",
    description: "All diamonds and gemstones come with internationally recognized certificates.",
  },
  {
    icon: Shield,
    title: "Lifetime Warranty",
    description: "Every piece is backed by our commitment to lasting quality and care.",
  },
];

const Features = () => {
  return (
    <section id="craftsmanship" className="py-24 md:py-32 bg-card/50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">
            Why Choose Us
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
            The <span className="text-gradient-gold">Gems Pride</span> Promise
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We believe that true luxury lies in the details, the craftsmanship, and the story behind every piece.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-8 bg-card border border-border/50 rounded-sm hover:border-primary/50 transition-all duration-500 hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-sm bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
