import { Button } from "@/components/ui/button";
import { Home, Zap, Apple, Car, Droplets, RefreshCw } from "lucide-react";

const categories = [
  { icon: Home, label: "Shelter" },
  { icon: Zap, label: "Power" },
  { icon: Apple, label: "Food" },
  { icon: Car, label: "Transportation" },
  { icon: Droplets, label: "Water" },
  { icon: RefreshCw, label: "Waste" }
];

export default function SustainableLiving() {
  return (
    <section id="sustainable" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern sustainable home with eco-friendly features" 
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="img-sustainable-home"
            />
          </div>
          
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="sustainable-title">
              Sustainable Living Philosophy
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="sustainable-history">
              Many sources claim that the concept of sustainable living started back in the 19th century long before the invention and widespread use of solar panels, geothermal energy etc.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="sustainable-definition">
              Today sustainable living generally means the use of natural principles of ecology to live without taking anything from the natural world that cannot be replaced. In other words, living simply and efficiently while making those things we use go as far as possible with the maximum functional life.
            </p>
            
            <div className="bg-card p-6 rounded-xl shadow-lg mb-8">
              <h3 className="text-xl font-semibold text-foreground mb-4" data-testid="categories-title">
                Six Lifestyle Categories for Sustainable Living:
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {categories.map((category, index) => (
                  <div key={index} className="flex items-center" data-testid={`category-${index}`}>
                    <category.icon className="text-primary mr-3 h-5 w-5" />
                    <span>{category.label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="sustainable-benefits">
              Self-sufficient, sustainable, and eco-friendly describe a principled way of living whereby one uses all that they need for individual safety, comfort and enjoyment while employing technologies that guarantee the same lifestyle is available for the future.
            </p>
            
            <Button 
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
              data-testid="button-learn-sustainable"
            >
              Learn More About Sustainable Living
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
