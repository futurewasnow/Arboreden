import { Button } from "@/components/ui/button";
import { TrendingUp, PiggyBank, Heart, Check } from "lucide-react";

const investmentFeatures = [
  {
    icon: TrendingUp,
    title: "Appreciation Potential",
    bgColor: "bg-primary",
    borderColor: "border-primary/20",
    cardBg: "bg-primary/5",
    checkColor: "text-primary",
    benefits: [
      "Prime location near Monteverde",
      "Limited development opportunity",
      "Growing eco-tourism market"
    ]
  },
  {
    icon: PiggyBank,
    title: "Cost Savings",
    bgColor: "bg-secondary",
    borderColor: "border-secondary/20",
    cardBg: "bg-secondary/5",
    checkColor: "text-secondary",
    benefits: [
      "Reduced food costs",
      "Energy independence",
      "Lower living expenses"
    ]
  },
  {
    icon: Heart,
    title: "Quality of Life",
    bgColor: "bg-accent",
    borderColor: "border-accent/20",
    cardBg: "bg-accent/5",
    checkColor: "text-accent",
    benefits: [
      "Clean air and water",
      "Peaceful community",
      "Connection with nature"
    ]
  }
];

export default function InvestmentSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="investment-title">
            Investment Opportunity
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="investment-subtitle">
            Secure your piece of paradise while investing in a sustainable future. Early investors benefit from pre-development pricing.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {investmentFeatures.map((feature, index) => (
            <div 
              key={index}
              className={`${feature.cardBg} p-8 rounded-2xl border ${feature.borderColor}`}
              data-testid={`investment-card-${index}`}
            >
              <div className="text-center mb-6">
                <div className={`w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <feature.icon className="text-white h-8 w-8" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground" data-testid={`investment-title-${index}`}>
                  {feature.title}
                </h3>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="flex items-start" data-testid={`investment-benefit-${index}-${benefitIndex}`}>
                    <Check className={`${feature.checkColor} mt-1 mr-3 h-4 w-4 flex-shrink-0`} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="bg-muted p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-foreground mb-4" data-testid="pricing-cta-title">
              Ready to Learn More?
            </h3>
            <p className="text-lg text-muted-foreground mb-6" data-testid="pricing-cta-description">
              Prices are available upon request. Contact us for detailed information about available parcels, financing options, and development timelines.
            </p>
            <Button 
              onClick={scrollToContact}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-request-pricing"
            >
              Request Pricing Information
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
