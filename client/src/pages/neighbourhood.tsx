import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { MapPin, Camera, Coffee, Plane, Mountain, TreePine } from "lucide-react";
import { useEffect } from "react";

export default function Neighbourhood() {
  useEffect(() => {
    document.title = "The Neighbourhood - Discover Monteverde and San Carlos Region | Arbor Eden";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Explore the beautiful Monteverde Cloud Forest region where Arbor Eden is located. Discover local attractions, wildlife, culture, and amenities in San Carlos, Costa Rica.");
    }
  }, []);

  const scrollToContact = () => {
    window.location.href = "/#contact";
  };

  const attractions = [
    {
      icon: TreePine,
      title: "Monteverde Cloud Forest",
      distance: "15 minutes",
      description: "World-renowned cloud forest preserve with incredible biodiversity, canopy walks, and guided nature tours."
    },
    {
      icon: Mountain,
      title: "Santa Elena Cloud Forest",
      distance: "20 minutes", 
      description: "Pristine cloud forest reserve offering hiking trails, bird watching, and spectacular mountain views."
    },
    {
      icon: Camera,
      title: "Wildlife Sanctuaries",
      distance: "10-25 minutes",
      description: "Multiple wildlife refuges featuring rescued animals, butterfly gardens, and educational programs."
    },
    {
      icon: Coffee,
      title: "Coffee Plantations",
      distance: "5-30 minutes",
      description: "Organic coffee farms offering tours, tastings, and insight into sustainable farming practices."
    },
    {
      icon: Plane,
      title: "Adventure Activities",
      distance: "15-30 minutes",
      description: "Zip-lining, canopy tours, hanging bridges, and horseback riding through stunning landscapes."
    },
    {
      icon: MapPin,
      title: "Monteverde Town",
      distance: "20 minutes",
      description: "Charming town with restaurants, shops, art galleries, and a vibrant international community."
    }
  ];

  const amenities = [
    "Fully equipped medical clinic in Monteverde",
    "International schools and educational programs",
    "Organic grocery stores and farmers markets",
    "Restaurants featuring farm-to-table cuisine",
    "Banks and financial services",
    "Internet and telecommunications infrastructure",
    "Public transportation connections",
    "Community centers and cultural venues"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section 
        className="pt-24 pb-20 bg-cover bg-center bg-fixed relative"
        style={{
          backgroundImage: `linear-gradient(rgba(34, 139, 34, 0.5), rgba(34, 139, 34, 0.5)), url('https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')`
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight" data-testid="neighbourhood-hero-title">
            The Neighbourhood
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed" data-testid="neighbourhood-hero-subtitle">
            Discover the magical Monteverde region of Costa Rica, home to pristine cloud forests, incredible wildlife, and a thriving sustainable community
          </p>
        </div>
      </section>

      {/* Location Overview */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="location-title">
                Prime Location in Costa Rica
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="location-description">
                Arbor Eden is strategically located in San Carlos, in the foothills of the world-famous Monteverde Cloud Forest. This UNESCO World Heritage region is renowned for its extraordinary biodiversity, stable climate, and commitment to environmental conservation.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="location-benefits">
                The area enjoys a perfect elevation of 1,200-1,500 meters above sea level, providing a comfortable year-round climate with temperatures averaging 18-24°C (64-75°F). The consistent moisture from cloud cover creates ideal conditions for permaculture and sustainable agriculture.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="location-community">
                You'll be joining an established international community of environmentally conscious residents, researchers, and conservationists who share your values of sustainability and nature preservation.
              </p>
              
              <Button 
                onClick={() => window.open("https://maps.google.com/", "_blank")}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                data-testid="button-view-map"
              >
                View on Map
              </Button>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1571104508999-893933ded431?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Aerial view of Monteverde cloud forest region" 
                className="rounded-2xl shadow-2xl w-full h-auto"
                data-testid="img-monteverde-aerial"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Local Attractions */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="attractions-title">
              Local Attractions & Activities
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="attractions-subtitle">
              World-class nature experiences and sustainable tourism opportunities right at your doorstep
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {attractions.map((attraction, index) => (
              <div 
                key={index}
                className="bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                data-testid={`attraction-card-${index}`}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <attraction.icon className="text-primary h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2" data-testid={`attraction-title-${index}`}>
                  {attraction.title}
                </h3>
                <p className="text-sm text-accent font-medium mb-4" data-testid={`attraction-distance-${index}`}>
                  {attraction.distance} from Arbor Eden
                </p>
                <p className="text-muted-foreground leading-relaxed" data-testid={`attraction-description-${index}`}>
                  {attraction.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Monteverde town center with local shops and restaurants" 
                className="rounded-2xl shadow-2xl w-full h-auto"
                data-testid="img-monteverde-town"
              />
            </div>
            
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="amenities-title">
                Modern Amenities & Services
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="amenities-description">
                While embracing sustainable living, you won't sacrifice modern conveniences. The Monteverde region offers all essential services and amenities you need for comfortable living.
              </p>
              
              <div className="grid gap-3">
                {amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center" data-testid={`amenity-${index}`}>
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    <span className="text-muted-foreground">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Climate Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="climate-title">
              Perfect Year-Round Climate
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8" data-testid="climate-description">
              Enjoy consistent, comfortable temperatures and the natural air conditioning of the cloud forest
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-card p-8 rounded-2xl shadow-lg" data-testid="climate-card-temperature">
              <h3 className="text-3xl font-bold text-primary mb-2">18-24°C</h3>
              <p className="text-lg font-semibold text-foreground mb-2">Average Temperature</p>
              <p className="text-muted-foreground">64-75°F year-round comfort</p>
            </div>
            
            <div className="bg-card p-8 rounded-2xl shadow-lg" data-testid="climate-card-elevation">
              <h3 className="text-3xl font-bold text-primary mb-2">1,200-1,500m</h3>
              <p className="text-lg font-semibold text-foreground mb-2">Elevation</p>
              <p className="text-muted-foreground">Perfect for health and comfort</p>
            </div>
            
            <div className="bg-card p-8 rounded-2xl shadow-lg" data-testid="climate-card-humidity">
              <h3 className="text-3xl font-bold text-primary mb-2">75-85%</h3>
              <p className="text-lg font-semibold text-foreground mb-2">Humidity</p>
              <p className="text-muted-foreground">Ideal for permaculture</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6" data-testid="cta-title">
            Experience Paradise Daily
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90" data-testid="cta-description">
            Living at Arbor Eden means waking up every day in one of the world's most beautiful and biodiverse regions. Come see why Costa Rica's Monteverde is considered a global treasure.
          </p>
          <Button 
            onClick={scrollToContact}
            className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-4"
            data-testid="button-visit-neighbourhood"
          >
            Schedule a Visit
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}