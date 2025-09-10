import { Check } from "lucide-react";

const benefits = [
  "Guaranteed non-GMO, organic foods",
  "Free of growth hormones and pesticides",
  "Long-term economic savings",
  "Market opportunities for excess produce"
];

export default function OrganicFood() {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="organic-title">
              Organic Food Production
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="organic-intro">
              "Organic" is a word that is used constantly in the media, on labels, and in everyday conversation. It appears in discussions about food production, health issues, the environment, food marketing, nutrition, and food safety.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="organic-philosophy">
              We believe in a conservative approach to growing food. Quite simply – we evolved as humans over millennium consuming plants and animals that were not treated with chemicals or modified by injecting foreign genes into their DNA.
            </p>
            
            <div className="bg-primary/5 p-6 rounded-xl border-l-4 border-primary mb-8">
              <h3 className="text-xl font-semibold text-foreground mb-3" data-testid="benefits-title">
                Benefits of Organic Production
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start" data-testid={`benefit-${index}`}>
                    <Check className="text-primary mt-1 mr-3 h-4 w-4 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="organic-satisfaction">
              The satisfaction and relief of knowing your food source is completely free of growth hormones, insecticides, pesticides and unwanted genetic modification is beyond measure.
            </p>
          </div>
          
          <div className="space-y-6">
            <img 
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
              alt="Organic farming techniques with raised garden beds" 
              className="rounded-2xl shadow-lg w-full h-auto"
              data-testid="img-organic-farming"
            />
            
            <img 
              src="https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
              alt="Community garden plots with diverse vegetable cultivation" 
              className="rounded-2xl shadow-lg w-full h-auto"
              data-testid="img-community-garden"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
