import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Users, Leaf, Target } from "lucide-react";
import { useEffect } from "react";

export default function About() {
  useEffect(() => {
    document.title = "About Arbor Eden - Our Vision for Sustainable Living in Costa Rica";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Learn about Arbor Eden's mission to create a sustainable permaculture community in Costa Rica's Monteverde Cloud Forest, designed by renowned permaculturist Dan Halsey.");
    }
  }, []);

  const scrollToContact = () => {
    window.location.href = "/#contact";
  };

  const values = [
    {
      icon: Leaf,
      title: "Environmental Stewardship",
      description: "We are committed to protecting and regenerating the natural environment through sustainable practices and permaculture principles."
    },
    {
      icon: Users,
      title: "Community Connection",
      description: "Building meaningful relationships with neighbors who share our values of sustainability, self-sufficiency, and environmental responsibility."
    },
    {
      icon: Target,
      title: "Self-Sufficiency",
      description: "Achieving independence through organic food production, renewable energy, and sustainable resource management systems."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-6" data-testid="about-hero-title">
              About Arbor Eden
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="about-hero-subtitle">
              Pioneering sustainable living in Costa Rica's pristine cloud forest region
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="mission-title">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="mission-description">
                Arbor Eden represents a new paradigm in sustainable living. Located in the foothills of Costa Rica's world-famous Monteverde Cloud Forest, we are creating a self-sufficient permaculture community that demonstrates how humans can live in harmony with nature.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="mission-vision">
                Our vision extends beyond individual properties to encompass a thriving ecosystem where residents produce their own organic food, generate renewable energy, and build lasting connections with like-minded neighbors who share our commitment to environmental stewardship.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center" data-testid="mission-point-1">
                  <CheckCircle className="text-primary mr-3 h-6 w-6" />
                  <span className="text-lg">Food and energy self-sufficiency</span>
                </div>
                <div className="flex items-center" data-testid="mission-point-2">
                  <CheckCircle className="text-primary mr-3 h-6 w-6" />
                  <span className="text-lg">Environmental regeneration and protection</span>
                </div>
                <div className="flex items-center" data-testid="mission-point-3">
                  <CheckCircle className="text-primary mr-3 h-6 w-6" />
                  <span className="text-lg">Community collaboration and education</span>
                </div>
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Lush cloud forest landscape in Costa Rica" 
                className="rounded-2xl shadow-2xl w-full h-auto"
                data-testid="img-cloud-forest"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="values-title">
              Our Core Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="values-subtitle">
              The principles that guide everything we do at Arbor Eden
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-card p-8 rounded-2xl shadow-lg text-center"
                data-testid={`value-card-${index}`}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-primary h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4" data-testid={`value-title-${index}`}>
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed" data-testid={`value-description-${index}`}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dan Halsey Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Dan Halsey, renowned permaculture designer" 
                className="rounded-2xl shadow-2xl w-full h-auto"
                data-testid="img-dan-halsey"
              />
            </div>
            
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="designer-title">
                Designed by Dan Halsey
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="designer-description">
                Arbor Eden has been meticulously planned and designed by{" "}
                <a 
                  href="http://southwoodscenter.com/" 
                  className="text-primary hover:underline font-medium" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  data-testid="link-dan-halsey-external"
                >
                  Dan Halsey
                </a>, a renowned permaculture expert with decades of experience in sustainable community development.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="designer-expertise">
                Dan's expertise in permaculture design ensures that every aspect of Arbor Eden - from water management and soil health to biodiversity and community layout - works in harmony to create a truly sustainable living environment.
              </p>
              
              <Button 
                onClick={() => window.open("http://southwoodscenter.com/", "_blank")}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                data-testid="button-learn-dan-halsey"
              >
                Learn More About Dan Halsey
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6" data-testid="cta-title">
            Join Our Community
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90" data-testid="cta-description">
            Be part of something extraordinary. Discover how you can become a founding member of Costa Rica's most innovative sustainable community.
          </p>
          <Button 
            onClick={scrollToContact}
            className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-4"
            data-testid="button-join-community"
          >
            Get Started Today
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}