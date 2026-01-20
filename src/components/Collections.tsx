import necklaceImage from "@/assets/collection-necklaces.jpg";
import ringImage from "@/assets/collection-rings.jpg";
import earringImage from "@/assets/collection-earrings.jpg";

const collections = [
  {
    title: "Necklaces",
    description: "Timeless pieces that elevate any ensemble",
    image: necklaceImage,
  },
  {
    title: "Rings",
    description: "Symbols of eternal love and commitment",
    image: ringImage,
  },
  {
    title: "Earrings",
    description: "Dazzling designs for every occasion",
    image: earringImage,
  },
];

const Collections = () => {
  return (
    <section id="collections" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">
            Our Collections
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
            Curated <span className="text-gradient-gold">Excellence</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Each piece in our collection tells a story of passion, precision, and unparalleled artistry.
          </p>
        </div>

        {/* Collection Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <div
              key={collection.title}
              className="group relative overflow-hidden border-gradient-gold rounded-sm hover-lift cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Container */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="font-display text-2xl md:text-3xl text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {collection.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {collection.description}
                </p>
                
                {/* Hover Line */}
                <div className="mt-4 w-0 h-px bg-primary transition-all duration-500 group-hover:w-full" />
              </div>

              {/* Shimmer Effect */}
              <div className="absolute inset-0 shimmer pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
