import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, MapPin, Calendar } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertLead } from "@shared/schema";

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: ""
  });

  const submitLead = useMutation({
    mutationFn: async (data: InsertLead) => {
      const response = await apiRequest("POST", "/api/leads", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Thank you for your interest!",
        description: "We will contact you soon with more information.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        interest: "",
        message: ""
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit form. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast({
        title: "Required fields missing",
        description: "Please fill in your name and email address.",
        variant: "destructive",
      });
      return;
    }
    submitLead.mutate(formData);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6" data-testid="contact-title">
              Start Your Journey
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90" data-testid="contact-subtitle">
              Ready to learn more about owning your piece of paradise? Our team is here to help you every step of the way.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center" data-testid="contact-email">
                <div className="w-12 h-12 bg-primary-foreground/10 rounded-full flex items-center justify-center mr-4">
                  <Mail className="text-primary-foreground h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Email Us</h3>
                  <p className="text-primary-foreground/80">info@arboredencr.com</p>
                </div>
              </div>
              
              <div className="flex items-center" data-testid="contact-location">
                <div className="w-12 h-12 bg-primary-foreground/10 rounded-full flex items-center justify-center mr-4">
                  <MapPin className="text-primary-foreground h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Location</h3>
                  <p className="text-primary-foreground/80">San Carlos, Costa Rica<br />Near Monteverde Cloud Forest</p>
                </div>
              </div>
              
              <div className="flex items-center" data-testid="contact-visits">
                <div className="w-12 h-12 bg-primary-foreground/10 rounded-full flex items-center justify-center mr-4">
                  <Calendar className="text-primary-foreground h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Site Visits</h3>
                  <p className="text-primary-foreground/80">Schedule a personal tour<br />of available parcels</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <div className="bg-primary-foreground/10 p-8 rounded-2xl backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-6" data-testid="form-title">Get in Touch</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-primary-foreground">Full Name *</Label>
                  <Input 
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className="mt-2 bg-primary-foreground text-foreground"
                    required
                    data-testid="input-name"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email" className="text-primary-foreground">Email Address *</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="mt-2 bg-primary-foreground text-foreground"
                    required
                    data-testid="input-email"
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone" className="text-primary-foreground">Phone Number</Label>
                  <Input 
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="mt-2 bg-primary-foreground text-foreground"
                    data-testid="input-phone"
                  />
                </div>
                
                <div>
                  <Label htmlFor="interest" className="text-primary-foreground">I'm Interested In</Label>
                  <Select value={formData.interest} onValueChange={(value) => handleChange("interest", value)}>
                    <SelectTrigger className="mt-2 bg-primary-foreground text-foreground" data-testid="select-interest">
                      <SelectValue placeholder="Select an option..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="parcel-info">Parcel Information</SelectItem>
                      <SelectItem value="pricing">Pricing Details</SelectItem>
                      <SelectItem value="site-visit">Site Visit</SelectItem>
                      <SelectItem value="financing">Financing Options</SelectItem>
                      <SelectItem value="community">Community Information</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="message" className="text-primary-foreground">Message</Label>
                  <Textarea 
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Tell us about your interest in Arbor Eden..."
                    className="mt-2 bg-primary-foreground text-foreground"
                    rows={4}
                    data-testid="textarea-message"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  disabled={submitLead.isPending}
                  data-testid="button-submit-form"
                >
                  {submitLead.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
