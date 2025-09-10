import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Heart, Globe, Sprout, Home, Users, Zap } from "lucide-react";
import { useEffect } from "react";

export default function Dream() {
  useEffect(() => {
    document.title = "The Dream - Arbor Eden's Vision for Sustainable Future in Costa Rica";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Discover Arbor Eden's dream of creating a self-sufficient, environmentally sustainable community in Costa Rica where residents live in harmony with nature.");
    }
  }, []);

  const scrollToContact = () => {
    window.location.href = "/#contact";
  };

  const dreamElements = [
    {
      icon: Globe,
      title: "Environmental Harmony",
      description: "A community that regenerates rather than depletes the natural environment, working with ecological principles to enhance biodiversity and soil health."
    },
    {
      icon: Sprout,
      title: "Food Security",
      description: "Complete food self-sufficiency through organic permaculture gardens, food forests, and sustainable protein sources like fish and poultry."
    },
    {
      icon: Zap,
      title: "Energy Independence",
      description: "100% renewable energy through solar power, micro-hydro systems, and biogas from organic waste, eliminating dependence on external energy sources."
    },
    {
      icon: Users,
      title: "Collaborative Community",
      description: "Neighbors working together, sharing knowledge and resources, creating a supportive network of like-minded individuals committed to sustainable living."
    },
    {
      icon: Home,
      title: "Integrated Living",
      description: "Homes designed to work with natural systems, using sustainable materials and passive design principles for comfort and efficiency."
    },
    {
      icon: Heart,
      title: "Quality of Life",
      description: "A peaceful, healthy lifestyle surrounded by pristine nature, clean air and water, and a strong sense of community purpose and connection."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section 
        className="pt-24 pb-20 bg-cover bg-center bg-fixed relative"
        style={{
          backgroundImage: `linear-gradient(rgba(45, 91, 61, 0.6), rgba(45, 91, 61, 0.6)), url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')`
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight" data-testid="dream-hero-title">
            The Dream
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed" data-testid="dream-hero-subtitle">
            Imagine a world where humans live in perfect harmony with nature, where every home is a sanctuary of sustainability, and where community means truly caring for one another and our planet.
          </p>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-20 bg-card">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8" data-testid="vision-title">
            Our Vision for the Future
          </h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="vision-description">
            Arbor Eden represents more than just a place to live - it's a blueprint for humanity's sustainable future. We envision a world where communities like ours demonstrate that it's not only possible but joyful to live without depleting the Earth's resources.
          </p>
          <p className="text-xl text-muted-foreground leading-relaxed" data-testid="vision-impact">
            Every quinta at Arbor Eden serves as a living laboratory, proving that self-sufficiency, environmental stewardship, and community connection can create abundance rather than scarcity.
          </p>
        </div>
      </section>

      {/* Dream Elements Grid */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="elements-title">
              Elements of the Dream
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="elements-subtitle">
              The key components that make Arbor Eden a model for sustainable community living
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dreamElements.map((element, index) => (
              <div 
                key={index}
                className="bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                data-testid={`dream-element-${index}`}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <element.icon className="text-primary h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4" data-testid={`element-title-${index}`}>
                  {element.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed" data-testid={`element-description-${index}`}>
                  {element.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Philosophy */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="philosophy-title">
                Living the Sustainable Dream
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="philosophy-p1">
                The dream of Arbor Eden goes beyond individual prosperity to encompass collective well-being and environmental regeneration. We believe that true abundance comes from working with natural systems rather than against them.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="philosophy-p2">
                Every aspect of life at Arbor Eden is designed to minimize environmental impact while maximizing quality of life. From our renewable energy systems to our organic food production, we prove daily that sustainable living is not about sacrifice - it's about smart, thoughtful choices.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="philosophy-p3">
                This is our gift to future generations: a demonstration that humans can be caretakers rather than consumers, creators rather than destroyers, and that our presence on Earth can actually make it healthier and more beautiful.
              </p>
              
              <Button 
                onClick={scrollToContact}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="button-join-dream"
              >
                Be Part of the Dream
              </Button>
            </div>
            
            <div className="space-y-6">
              <img 
                src="https://images.unsplash.com/photo-1586592707227-0928ed1a3d5c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
                alt="Sustainable permaculture garden with diverse crops" 
                className="rounded-2xl shadow-lg w-full h-auto"
                data-testid="img-permaculture-garden"
              />
              
              <img 
                src="https://images.unsplash.com/photo-1616084427659-6c62e0ca3c33?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
                alt="Solar panels on eco-friendly home in forest setting" 
                className="rounded-2xl shadow-lg w-full h-auto"
                data-testid="img-solar-home"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8" data-testid="legacy-title">
            A Legacy for Future Generations
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 leading-relaxed" data-testid="legacy-description">
            The dream of Arbor Eden extends far beyond our community boundaries. We are creating a replicable model that can inspire and guide similar projects around the world, showing that sustainable living is not just possible but essential for our planet's future.
          </p>
          <p className="text-lg mb-10 text-primary-foreground/80 leading-relaxed" data-testid="legacy-call">
            When you join Arbor Eden, you're not just buying land - you're investing in a dream that will benefit countless generations to come. You're proving that another way is possible.
          </p>
          
          <Button 
            onClick={scrollToContact}
            className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-4"
            data-testid="button-invest-dream"
          >
            Invest in the Dream
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}