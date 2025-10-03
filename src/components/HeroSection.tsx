import { Calendar, MapPin, Shield, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-healthcare.jpg';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Align Primary Care Healthcare Team"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Main Content */}
          <div className="space-y-8 fade-in">
            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-3">
              <span className="trust-badge">Medicare Accepted</span>
              <span className="trust-badge">Same-Day Appointments</span>
              <span className="trust-badge">DFW Metroplex</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Your Health,
                <span className="bg-gradient-to-r from-primary to-trust bg-clip-text text-transparent"> Our Priority</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                Committed to improving the health of our communities through experienced leadership, 
                excellence in care, and personalized treatment plans that put you first.
              </p>
            </div>

            {/* Key Features */}
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Patient-Centered</h3>
                  <p className="text-sm text-muted-foreground">Personalized care</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Shield className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Trusted Care</h3>
                  <p className="text-sm text-muted-foreground">Experienced team</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-trust/10 rounded-lg flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-trust" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Accessible</h3>
                  <p className="text-sm text-muted-foreground">4 DFW locations</p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="btn-appointment text-lg px-8 py-4">
                <Calendar className="mr-2 h-5 w-5" />
                Book Your Appointment
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 hover:bg-secondary">
                <MapPin className="mr-2 h-5 w-5" />
                Find Locations
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">4</div>
                <div className="text-sm text-muted-foreground">DFW Locations</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">15+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">1000+</div>
                <div className="text-sm text-muted-foreground">Happy Patients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Patient Support</div>
              </div>
            </div>
          </div>

          {/* Right Column - Quick Actions */}
          <div className="space-y-6 slide-up">
            <div className="healthcare-card bg-gradient-to-br from-card to-secondary/20">
              <h3 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h3>
              
              <div className="space-y-4">
                <a href="#services" className="block p-4 bg-background rounded-lg hover:bg-secondary/50 transition-colors duration-200">
                  <h4 className="font-medium text-foreground">Our Services</h4>
                  <p className="text-sm text-muted-foreground">Direct Primary Care, Cardiac Wellness & More</p>
                </a>
                
                <a href="#locations" className="block p-4 bg-background rounded-lg hover:bg-secondary/50 transition-colors duration-200">
                  <h4 className="font-medium text-foreground">Locations</h4>
                  <p className="text-sm text-muted-foreground">4 Convenient DFW Area Clinics</p>
                </a>
                
                <a href="#insurance" className="block p-4 bg-background rounded-lg hover:bg-secondary/50 transition-colors duration-200">
                  <h4 className="font-medium text-foreground">Insurance Info</h4>
                  <p className="text-sm text-muted-foreground">Medicare, Medicaid, Commercial Plans</p>
                </a>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="healthcare-card bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
              <h3 className="text-lg font-semibold text-foreground mb-2">Need Immediate Care?</h3>
              <p className="text-muted-foreground mb-4">Call or text us for same-day appointments</p>
              <Button className="w-full btn-appointment">
                Call Now: (214) 555-0100
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;