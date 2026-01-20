import { Button } from "./ui/button";
import heroImage from "@/assets/hero-jewelry.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury gemstone jewelry"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center py-20">
        <div className="max-w-4xl mx-auto">
          {/* Tagline */}
          <p className="text-primary tracking-[0.3em] uppercase text-sm md:text-base mb-6 animate-fade-in">
            Exquisite Craftsmanship Since 1985
          </p>

          {/* Main Heading */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold leading-tight mb-8 animate-fade-in-up">
            Where <span className="text-gradient-gold">Elegance</span>
            <br />
            Meets Eternity
          </h1>

          {/* Subheading */}
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in-delay">
            Discover our curated collection of exceptional gemstones and bespoke jewelry, 
            crafted for those who appreciate timeless beauty.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-delay">
            <Button variant="hero" size="xl">
              Explore Collections
            </Button>
            <Button variant="heroOutline" size="xl">
              Our Story
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-px h-16 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
