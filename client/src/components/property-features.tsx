import { Droplets, TreePine, Sprout, Home, Package, Zap } from "lucide-react";

const features = [
  {
    icon: Droplets,
    title: "Fish-Stocked Ponds",
    description: "Each property features a private pond stocked with fish, providing a sustainable protein source and natural water management."
  },
  {
    icon: TreePine,
    title: "Fruit & Nut Orchards",
    description: "Hundreds of fruit, nut, and palm trees provide year-round harvests and create natural food forests."
  },
  {
    icon: Sprout,
    title: "Organic Gardens",
    description: "Large vegetable gardens designed for organic, non-GMO food production using permaculture principles."
  },
  {
    icon: Home,
    title: "Chicken Coops",
    description: "Purpose-built structures for raising chickens, ensuring fresh eggs and natural pest control."
  },
  {
    icon: Package,
    title: "Bee Boxes",
    description: "Stingless bee boxes for honey production and natural pollination of your food crops."
  },
  {
    icon: Zap,
    title: "Energy Independence",
    description: "Solar power systems and sustainable energy solutions for complete off-grid living."
  }
];

export default function PropertyFeatures() {
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="features-title">
            What Makes Each Quinta Special
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="features-subtitle">
            Every homesite is thoughtfully designed to provide complete self-sufficiency and sustainable living
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              data-testid={`feature-card-${index}`}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <feature.icon className="text-primary h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4" data-testid={`feature-title-${index}`}>
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed" data-testid={`feature-description-${index}`}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
