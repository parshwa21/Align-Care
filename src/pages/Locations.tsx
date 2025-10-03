import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Layout from '@/components/Layout';
import { MapPin, Phone, Clock, User, Car, Accessibility } from 'lucide-react';
import locationsHero from '@/assets/locations-hero.jpg';

const locations = [
  {
    name: "Garland Location",
    address: "5506 Broadway Blvd",
    city: "Garland, TX 75043",
    phone: "(972) 686-1234",
    fax: "(972) 686-9000",
    hours: "Monday - Friday: 8:00 AM - 5:00 PM",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3343.3!2d-96.6348!3d32.9126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c2a5b9b5b5b5b%3A0x5b5b5b5b5b5b5b5b!2s5506%20Broadway%20Blvd%2C%20Garland%2C%20TX%2075043!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus",
    patientPortal: "https://mycw122.ecwcloud.com/portal16862/jsp/100mp/login_otp.jsp",
    appointmentLink: "https://curogram.com/online-requests/64067d9d344724590b082bf8"
  },
  {
    name: "Dallas Location (West Virginia Dr)", 
    address: "8067 West Virginia Dr",
    city: "Dallas, TX 75237",
    phone: "(972) 230-5601",
    fax: "(972) 230-5591", 
    hours: "Monday - Friday: 8:00 AM - 5:00 PM",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3354.8!2d-96.8671!3d32.6982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e8c8c8c8c8c8c%3A0x8c8c8c8c8c8c8c8c!2s8067%20West%20Virginia%20Dr%2C%20Dallas%2C%20TX%2075237!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus",
    patientPortal: "https://mycw122.ecwcloud.com/portal16862/jsp/100mp/login_otp.jsp",
    appointmentLink: "https://curogram.com/online-requests/662c9d54c2bec4154b744abc"
  },
  {
    name: "Carrollton Location",
    address: "2775 E Trinity Mills Rd", 
    city: "Carrollton, TX 75006",
    phone: "(469) 269-0272",
    fax: "(469) 854-2143",
    hours: "Monday - Friday: 8:00 AM - 5:00 PM",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3337.2!2d-96.8902!3d32.9847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c1f1f1f1f1f1f%3A0x1f1f1f1f1f1f1f1f!2s2775%20E%20Trinity%20Mills%20Rd%2C%20Carrollton%2C%20TX%2075006!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus",
    patientPortal: "https://mycw122.ecwcloud.com/portal16862/jsp/100mp/login_otp.jsp",
    appointmentLink: "https://curogram.com/online-requests/662c9d54c2bec4154b744abc"
  },
  {
    name: "Dallas Location (Elam Rd)",
    address: "9353 Elam Rd",
    city: "Dallas, TX 75217", 
    phone: "(972) 544-0400",
    fax: "(469) 943-2933",
    hours: "Monday - Friday: 8:00 AM - 5:00 PM",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3349.1!2d-96.6615!3d32.7425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864ea0a0a0a0a0a0%3A0xa0a0a0a0a0a0a0a0!2s9353%20Elam%20Rd%2C%20Dallas%2C%20TX%2075217!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus",
    patientPortal: "https://mycw122.ecwcloud.com/portal16862/jsp/100mp/login_otp.jsp",
    appointmentLink: "https://curogram.com/online-requests/662c9d54c2bec4154b744abc"
  }
];

const Locations = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section 
        className="relative min-h-[60vh] flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${locationsHero})`,
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Find Your Nearest Location
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Convenient healthcare access across the Dallas-Fort Worth area
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              <MapPin className="mr-2 h-5 w-5" />
              Find Nearest Location
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 bg-white/10 border-white/30 text-white hover:bg-white/20">
              <Phone className="mr-2 h-5 w-5" />
              Call Main Line
            </Button>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Locations
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Four convenient locations throughout the DFW metroplex, each equipped with 
              state-of-the-art facilities and experienced healthcare professionals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {locations.map((location, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/20">
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {location.name}
                      </h3>
                      <div className="flex items-start text-muted-foreground mb-2">
                        <MapPin className="h-5 w-5 mt-1 mr-3 text-primary shrink-0" />
                        <div>
                          <p>{location.address}</p>
                          <p>{location.city}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center text-muted-foreground">
                      <Phone className="h-5 w-5 mr-3 text-primary" />
                      <span>{location.phone}</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Clock className="h-5 w-5 mr-3 text-primary" />
                      <span>{location.hours}</span>
                    </div>
                  </div>

                  {/* Google Maps Embed */}
                  <div className="mb-6 rounded-lg overflow-hidden border border-border/50">
                    <iframe
                      src={location.mapEmbed}
                      width="100%"
                      height="200"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Map of ${location.name}`}
                    ></iframe>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    <Button 
                      variant="default" 
                      className="w-full"
                      onClick={() => window.open(location.appointmentLink, '_blank')}
                    >
                      Book Appointment
                    </Button>
                    <div className="grid grid-cols-2 gap-3">
                      <Button 
                        variant="secondary" 
                        className="w-full"
                        onClick={() => window.open(location.patientPortal, '_blank')}
                      >
                        <User className="mr-2 h-4 w-4" />
                        Patient Portal
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => window.open(`tel:${location.phone}`, '_self')}
                      >
                        <Phone className="mr-2 h-4 w-4" />
                        Call Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose Our Locations
            </h2>
            <p className="text-xl text-muted-foreground">
              Every location is designed with your comfort and convenience in mind
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-primary/10 p-6 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                <Car className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Ample Parking</h3>
              <p className="text-muted-foreground">
                Free, convenient parking available at all locations with easy access to the building.
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-primary/10 p-6 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                <Accessibility className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Fully Accessible</h3>
              <p className="text-muted-foreground">
                ADA compliant facilities with wheelchair accessibility and accommodations for all patients.
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-primary/10 p-6 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                <Clock className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Extended Hours</h3>
              <p className="text-muted-foreground">
                Convenient scheduling options with consistent hours across all locations to fit your needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Schedule Your Visit?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Contact any of our locations directly or use our main line to be connected 
            to the most convenient location for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              <Phone className="mr-2 h-5 w-5" />
              Call Main Line: (469) 656-5050
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8">
              Book Online Appointment
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Locations;