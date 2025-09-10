import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function CommunityOverview() {
  return (
    <section id="community" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="community-title">
              Permaculture Paradise in Costa Rica
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="community-description">
              Arbor Eden is a permaculture community of quintas or homesites in the foothills of the world famous Monteverde Cloud Forest designed by renowned permaculturist{" "}
              <a 
                href="http://southwoodscenter.com/" 
                className="text-primary hover:underline font-medium" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="link-dan-halsey"
              >
                Dan Halsey
              </a>.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="community-goal">
              Our goal is to be self-sufficient in both food and energy. With a minimum of 5,000 M² (1.25 acres) each quinta has a fish-stocked pond, hundreds of fruit, nut and palm trees, a large vegetable garden, chicken coops, stingless bee boxes for honey production and more.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center text-foreground" data-testid="feature-phase-one">
                <CheckCircle className="text-primary mr-3 h-6 w-6" />
                <span className="text-lg">Phase One: 21 quintas available</span>
              </div>
              <div className="flex items-center text-foreground" data-testid="feature-expansion">
                <CheckCircle className="text-primary mr-3 h-6 w-6" />
                <span className="text-lg">Future expansion to 80 total homesites</span>
              </div>
              <div className="flex items-center text-foreground" data-testid="feature-acreage">
                <CheckCircle className="text-primary mr-3 h-6 w-6" />
                <span className="text-lg">Minimum 1.25 acres per property</span>
              </div>
              <div className="flex items-center text-foreground" data-testid="feature-designer">
                <CheckCircle className="text-primary mr-3 h-6 w-6" />
                <span className="text-lg">Designed by renowned permaculturist Dan Halsey</span>
              </div>
            </div>
            
            <Button 
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-learn-vision"
            >
              Learn More About Our Vision
            </Button>
          </div>
          
          <div>
            <img 
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Aerial view of sustainable permaculture community" 
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="img-community-aerial"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
