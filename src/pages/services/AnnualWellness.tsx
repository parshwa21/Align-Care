import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Clock, DollarSign, Shield, TestTube, MapPin } from "lucide-react";
import heroImage from "@/assets/annual-wellness-hero.jpg";
import consultationImage from "@/assets/consultation-room.jpg";
import equipmentImage from "@/assets/medical-equipment.jpg";

const AnnualWellness = () => {
  return (
    <Layout>
      {/* SEO Meta Tags */}
      <title>Annual Wellness & Preventative Care | Align Primary Care - Same Day Appointments</title>
      <meta 
        name="description" 
        content="Routine check-ups and preventive care to maintain your health and catch potential issues early. Same-day appointments, affordable cash pay options, and comprehensive allergy testing." 
      />
      <meta name="keywords" content="annual wellness, preventative care, same day appointments, affordable healthcare, allergy testing, primary care" />
      <link rel="canonical" href="/services/annual-wellness" />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-secondary/80" />
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-fade-in">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
            <div className="text-2xl font-bold">Same</div>
            <div className="text-sm">Day Care</div>
          </div>
        </div>
        
        <div className="absolute top-32 right-16 animate-fade-in delay-300">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
            <div className="text-2xl font-bold">All</div>
            <div className="text-sm">Insurance</div>
          </div>
        </div>

        <div className="absolute bottom-32 left-16 animate-fade-in delay-500">
          <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
            ✓ Preventative Care
          </Badge>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Annual Wellness
            <span className="block text-accent">& Preventative Care</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 animate-fade-in delay-200">
            Routine check-ups and preventive care to maintain your health and catch potential issues early
          </p>
          <div className="flex justify-center animate-fade-in delay-400">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-colors">
              Book Same-Day Appointment
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-background to-secondary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Preventative Healthcare
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Accessible, affordable, and convenient care with same-day appointments and comprehensive services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Same-Day Appointments</h3>
              <p className="text-muted-foreground">
                No wait time for new and returning patients with prompt, efficient service
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Affordable Care</h3>
              <p className="text-muted-foreground">
                Cash pay options and affordable self-pay rates for uninsured patients
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">All Insurance Accepted</h3>
              <p className="text-muted-foreground">
                We work with all major insurance providers for seamless, cost-effective care
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Convenient and Accessible Care */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Convenient and Accessible Care</CardTitle>
                    <CardDescription>
                      Timely care when you need it most
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      We understand the importance of timely care, which is why we offer same-day appointments available without wait time.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Same-day appointments available
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        No wait time required
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        New and returning patients welcome
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Prompt and efficient service
                      </li>
                    </ul>
                    <img 
                      src={consultationImage} 
                      alt="Medical consultation room for same-day appointments"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </CardContent>
                </Card>

                {/* Affordable Healthcare Solutions */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                      <DollarSign className="w-6 h-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Affordable Healthcare Solutions</CardTitle>
                    <CardDescription>
                      Quality care at reasonable prices
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      At elite360health, we believe in making healthcare accessible to everyone with affordable cash pay primary care visits.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Affordable cash pay options
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Quality care at reasonable prices
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Self-pay rates for uninsured patients
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Accessible healthcare for everyone
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Insurance and Payment Options */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                      <Shield className="w-6 h-6 text-secondary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Insurance and Payment Options</CardTitle>
                    <CardDescription>
                      Comprehensive coverage and flexible payment
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Our clinic accepts all major insurance, making it easier for you to receive care without worrying about coverage.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        All major insurance accepted
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Seamless and cost-effective treatment
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Work with various insurance providers
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Affordable self-pay packages available
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Comprehensive Allergy Testing */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <TestTube className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Comprehensive Allergy Testing</CardTitle>
                    <CardDescription>
                      Identify and manage allergies effectively
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      We offer allergy testing to help identify and manage any allergies you may have with thorough testing and personalized treatment plans.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Comprehensive allergy testing
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Thorough testing procedures
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Personalized treatment plans
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Best possible allergy care
                      </li>
                    </ul>
                    <img 
                      src={equipmentImage} 
                      alt="Medical equipment for allergy testing"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Contact Form */}
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Book Your Appointment Today</CardTitle>
                  <CardDescription>
                    Experience personalized, patient-centered care
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Schedule Same-Day Appointment
                  </Button>
                  <Button variant="outline" className="w-full">
                    Check Insurance Coverage
                  </Button>
                  
                  <div className="pt-4 border-t space-y-3">
                    <div className="text-sm">
                      <div className="font-medium text-foreground">Phone</div>
                      <div className="text-muted-foreground">(555) 123-4567</div>
                    </div>
                    <div className="text-sm">
                      <div className="font-medium text-foreground">Email</div>
                      <div className="text-muted-foreground">info@alignprimarycare.com</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Locations */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Our Locations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <div className="font-medium text-foreground">Dallas, TX</div>
                    <div className="text-muted-foreground">Convenient location serving Dallas area</div>
                  </div>
                  <div className="text-sm">
                    <div className="font-medium text-foreground">Garland, TX</div>
                    <div className="text-muted-foreground">Easy access for Garland residents</div>
                  </div>
                  <Button variant="outline" className="w-full text-sm">
                    Get Directions
                  </Button>
                </CardContent>
              </Card>

              {/* Services */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Additional Services</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start text-sm story-link">
                    Weight Loss Management
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-sm story-link">
                    Allergy Testing
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-sm story-link">
                    Primary Care Services
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AnnualWellness;