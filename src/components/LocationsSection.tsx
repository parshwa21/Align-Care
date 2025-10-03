import { MapPin, Phone, Printer, Clock, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LocationsSection = () => {
  const locations = [
    {
      name: 'Dallas - West Virginia',
      address: '8067 West Virginia Dr',
      city: 'Dallas, TX',
      phone: '(214) 555-0101',
      fax: '(214) 555-0201',
      hours: 'Mon-Fri: 8AM-6PM, Sat: 9AM-2PM',
      mapLink: 'https://maps.google.com/?q=8067+West+Virginia+Dr+Dallas+TX',
    },
    {
      name: 'Dallas - Elam Road',
      address: '9353 Elam Rd',
      city: 'Dallas, TX',
      phone: '(214) 555-0102',
      fax: '(214) 555-0202',
      hours: 'Mon-Fri: 8AM-6PM, Sat: 9AM-2PM',
      mapLink: 'https://maps.google.com/?q=9353+Elam+Rd+Dallas+TX',
    },
    {
      name: 'Garland - Broadway',
      address: '6330 Broadway Blvd STE C',
      city: 'Garland, TX',
      phone: '(214) 555-0103',
      fax: '(214) 555-0203',
      hours: 'Mon-Fri: 8AM-6PM, Sat: 9AM-2PM',
      mapLink: 'https://maps.google.com/?q=6330+Broadway+Blvd+STE+C+Garland+TX',
    },
    {
      name: 'Carrollton - Trinity Mills',
      address: '2775 E Trinity Mills Rd',
      city: 'Carrollton, TX',
      phone: '(214) 555-0104',
      fax: '(214) 555-0204',
      hours: 'Mon-Fri: 8AM-6PM, Sat: 9AM-2PM',
      mapLink: 'https://maps.google.com/?q=2775+E+Trinity+Mills+Rd+Carrollton+TX',
    },
  ];

  return (
    <section id="locations" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Convenient
            <span className="bg-gradient-to-r from-primary to-trust bg-clip-text text-transparent"> DFW Locations</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're proud to serve the Dallas-Fort Worth Metroplex with four convenient locations, 
            making quality healthcare accessible throughout the community.
          </p>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {locations.map((location, index) => (
            <div key={location.name} className="healthcare-card slide-up" style={{ animationDelay: `${index * 150}ms` }}>
              {/* Location Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{location.name}</h3>
                    <p className="text-sm text-muted-foreground">Align Primary Care</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="hover:bg-secondary">
                  <Navigation className="h-4 w-4 mr-2" />
                  Get Directions
                </Button>
              </div>

              {/* Location Details */}
              <div className="space-y-4">
                {/* Address */}
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">{location.address}</p>
                    <p className="text-muted-foreground">{location.city}</p>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground">Call/Text</p>
                      <p className="font-medium text-foreground">{location.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Printer className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    <div>
                      <p className="text-sm text-muted-foreground">Fax</p>
                      <p className="font-medium text-foreground">{location.fax}</p>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-trust flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">Hours</p>
                    <p className="font-medium text-foreground">{location.hours}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-border">
                <Button className="flex-1 btn-appointment">
                  Book Appointment
                </Button>
                <Button variant="outline" className="flex-1 hover:bg-secondary">
                  Call Now
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Map Integration CTA */}
        <div className="healthcare-card bg-gradient-to-br from-secondary/30 to-muted text-center">
          <h3 className="text-2xl font-semibold text-foreground mb-4">
            Find Your Nearest Location
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            All our locations offer the same high-quality care and services. Choose the most convenient location for you, 
            or visit multiple locations as needed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="btn-appointment">
              <MapPin className="mr-2 h-5 w-5" />
              View Interactive Map
            </Button>
            <Button variant="outline" size="lg" className="hover:bg-secondary">
              <Phone className="mr-2 h-5 w-5" />
              Call Main Line: (214) 555-0100
            </Button>
          </div>
        </div>

        {/* Location Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 fade-in">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto">
              <MapPin className="h-8 w-8 text-primary" />
            </div>
            <h4 className="text-lg font-semibold text-foreground">Strategic Locations</h4>
            <p className="text-muted-foreground">
              Strategically placed throughout DFW for maximum accessibility and convenience.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mx-auto">
              <Clock className="h-8 w-8 text-accent" />
            </div>
            <h4 className="text-lg font-semibold text-foreground">Extended Hours</h4>
            <p className="text-muted-foreground">
              Monday through Saturday hours to accommodate your busy schedule.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-trust/10 rounded-xl flex items-center justify-center mx-auto">
              <Phone className="h-8 w-8 text-trust" />
            </div>
            <h4 className="text-lg font-semibold text-foreground">Same-Day Access</h4>
            <p className="text-muted-foreground">
              Call or text any location for same-day appointments and urgent care needs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationsSection;