import { Button } from "./ui/button";

const CTA = () => {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-primary" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-primary" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Tagline */}
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-6">
            Begin Your Journey
          </p>

          {/* Heading */}
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-8 leading-tight">
            Let Us Create Something
            <br />
            <span className="text-gradient-gold">Extraordinary</span> For You
          </h2>

          {/* Description */}
          <p className="text-muted-foreground text-lg mb-12 max-w-xl mx-auto">
            Schedule a private consultation with our gemologists and jewelry experts 
            to design your perfect piece.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="xl">
              Schedule Consultation
            </Button>
            <Button variant="heroOutline" size="xl">
              Call Us Today
            </Button>
          </div>

          {/* Trust Badge */}
          <p className="mt-12 text-muted-foreground text-sm">
            Trusted by over <span className="text-primary font-semibold">10,000+</span> satisfied clients worldwide
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
