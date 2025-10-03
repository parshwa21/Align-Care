import { Heart, Shield, Users, Clock, MapPin, Phone, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import Layout from '@/components/Layout';

const About = () => {
  // Provider data with real location assignments and schedules
  const providers = [
    {
      id: 1,
      name: 'Dr. Laquita Shepherd',
      credentials: 'MD',
      title: 'Family Physician',
      bio: 'Improving the health status of the communities we serve, through experienced leadership and excellence in delivering quality healthcare services, positioning patient care as our Priority.',
      specialties: ['Family Medicine', 'Preventive Care', 'Chronic Disease Management', 'Community Health'],
      locations: [
        { 
          name: 'Align Primary Care - Garland',
          address: '5506 Broadway Blvd, Garland, TX',
          hours: 'Mon–Fri: 8:00 AM – 5:00 PM | Sat–Sun: Closed', 
          phone: '(972) 555-0101' 
        }
      ],
      schedulingUrl: 'https://curogram.com/online-requests/64067d9d344724590b082bf8',
      image: '/assets/images/37270476-36c6-47cd-b70a-a6e758390b86.png'
    },
    {
      id: 2,
      name: 'Jaysen Dale',
      credentials: 'NP',
      title: 'Nurse Practitioner - Family Medicine',
      bio: 'Jaysen provides comprehensive family medicine care with a focus on building strong patient relationships and promoting wellness across all ages. His patient-centered approach emphasizes prevention and health education.',
      specialties: ['Family Medicine', 'Adult Primary Care', 'Wellness Exams', 'Health Maintenance'],
      locations: [
        { 
          name: 'Align Primary Care - Garland', 
          address: '5506 Broadway Blvd, Garland, TX',
          hours: 'Mon–Fri: 8:00 AM – 5:00 PM | Sat–Sun: Closed', 
          phone: '(972) 555-0101' 
        }
      ],
      schedulingUrl: 'https://curogram.com/online-requests/662c9d54c2bec4154b744abc',
      image: '/assets/images/16caa0d0-9c57-427d-8aa5-07dec7b4b382.png'
    },
    {
      id: 3,
      name: 'Dr. Bruce Koehler',
      credentials: 'MD',
      title: 'Pediatrician',
      bio: 'Dr. Koehler specializes in pediatric care, serving families across the DFW Metroplex. He is dedicated to providing comprehensive healthcare for children from infancy through adolescence, focusing on growth, development, and preventive care.',
      specialties: ['Pediatric Care', 'Child Development', 'Adolescent Health', 'Preventive Pediatrics'],
      locations: [
        { 
          name: 'Align Primary Care Pediatrics - Garland', 
          address: '5506 Broadway Blvd, Garland, TX',
          hours: 'Mon–Fri: 8:00 AM – 5:00 PM | Sat–Sun: Closed', 
          phone: '(972) 555-0102' 
        }
      ],
      schedulingUrl: 'https://curogram.com/online-requests/64067d9d344724590b082bf8',
      serviceArea: 'Serving Across DFW',
      image: '/placeholder-doctor-3.jpg'
    },
    {
      id: 4,
      name: 'Dr. Oladele Olusanya',
      credentials: 'MD',
      title: 'Family Medicine Physician',
      bio: 'Dr. Olusanya brings extensive experience in family medicine with a commitment to providing personalized care for patients of all ages. He emphasizes preventive care and takes a holistic approach to health and wellness.',
      specialties: ['Family Medicine', 'Preventive Care', 'Chronic Disease Management', 'Adult Primary Care'],
      locations: [
        { 
          name: 'Align Primary Care - Dallas',
          address: '9353 Elam Rd, Dallas, TX',
          hours: 'Mon–Fri: 8:00 AM – 5:00 PM | Sat–Sun: Closed', 
          phone: '(214) 555-0201' 
        }
      ],
      schedulingUrl: 'https://curogram.com/online-requests/662c9d54c2bec4154b744abc',
      image: '/assets/images/ddf4a34d-af3a-4857-a578-781004136bd9.png'
    },
    {
      id: 5,
      name: 'Josephine Nwaege',
      credentials: 'AGPC NP-C',
      title: 'Nurse Practitioner - Family Medicine',
      bio: 'Josephine is a board-certified Adult-Gerontology Primary Care Nurse Practitioner who provides comprehensive healthcare services. She focuses on evidence-based care while building meaningful relationships with her patients.',
      specialties: ['Family Medicine', 'Adult Primary Care', 'Gerontology', 'Chronic Disease Management'],
      locations: [
        { 
          name: 'Align Primary Care - Dallas', 
          address: '9353 Elam Rd, Dallas, TX',
          hours: 'Mon–Fri: 8:00 AM – 5:00 PM | Sat–Sun: Closed', 
          phone: '(214) 555-0201' 
        }
      ],
      schedulingUrl: 'https://curogram.com/online-requests/662c9d54c2bec4154b744abc',
      image: '/assets/images/a20a2b03-ea5a-48c3-be24-e5314c0c6d1f.png'
    },
    {
      id: 6,
      name: 'Jennifer Chambers',
      credentials: 'NP',
      title: 'Nurse Practitioner - Family Medicine',
      bio: 'Jennifer provides comprehensive family medicine care with a passion for preventive health and patient education. She works closely with patients to develop personalized care plans that promote optimal health outcomes.',
      specialties: ['Family Medicine', 'Preventive Care', 'Women\'s Health', 'Chronic Disease Management'],
      locations: [
        { 
          name: 'Align Primary Care - Carrollton', 
          address: 'Carrollton, TX',
          hours: 'Mon–Fri: 8:30 AM – 5:30 PM | Sat–Sun: Closed', 
          phone: '(972) 555-0301' 
        }
      ],
      schedulingUrl: 'https://curogram.com/online-requests/662c9d54c2bec4154b744abc',
      image: '/assets/images/4f3d5906-8422-4051-9c50-4641ccfcd912.png'
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Align Primary Care
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Welcome to a healthcare experience that puts you first. We're dedicated to providing 
            personalized, comprehensive primary care that focuses on your unique health journey 
            and well-being in the heart of the DFW Metroplex.
          </p>
        </div>
      </section>

      {/* Our Providers Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Meet Our Healthcare Team</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our experienced healthcare professionals are dedicated to providing personalized, 
              compassionate care tailored to your unique health needs and goals.
            </p>
          </div>

          {/* Provider Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {providers.map((provider) => (
              <Card key={provider.id} className="healthcare-card hover:shadow-xl">
                <CardHeader className="pb-4">
                  <div className="flex items-start space-x-4">
                    {/* Provider Photo */}
                    <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden">
                      {provider.image && !provider.image.includes('placeholder') ? (
                        <img 
                          src={provider.image} 
                          alt={`${provider.name}, ${provider.credentials}`}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Stethoscope className="h-10 w-10 text-primary" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-1">{provider.name}</h3>
                      <p className="text-primary font-medium mb-1">{provider.credentials}</p>
                      <p className="text-muted-foreground text-sm">{provider.title}</p>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  {/* Provider Bio */}
                  <p className="text-muted-foreground leading-relaxed">{provider.bio}</p>
                  
                  {/* Special Service Area (for pediatrics) */}
                  {provider.serviceArea && (
                    <div className="bg-accent/10 rounded-lg p-3">
                      <p className="text-sm font-medium text-accent">{provider.serviceArea}</p>
                    </div>
                  )}

                  {/* Specialties */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Specialties</p>
                    <div className="flex flex-wrap gap-2">
                      {provider.specialties.map((specialty, index) => (
                        <span key={index} className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Locations & Hours */}
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground font-medium">Practice Location & Hours</p>
                    {provider.locations.map((location, index) => (
                      <div key={index} className="bg-muted/50 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-start space-x-2 flex-1">
                            <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="font-medium text-foreground">{location.name}</p>
                              <p className="text-sm text-muted-foreground">{location.address}</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm" className="text-xs ml-2">
                            <Phone className="h-3 w-3 mr-1" />
                            {location.phone}
                          </Button>
                        </div>
                        <div className="flex items-center space-x-2 ml-6">
                          <Clock className="h-4 w-4 text-accent flex-shrink-0" />
                          <p className="text-sm text-muted-foreground">{location.hours}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Appointment Button */}
                  <Button 
                    className="w-full btn-appointment"
                    onClick={() => window.open(provider.schedulingUrl, '_blank', 'noopener,noreferrer')}
                  >
                    Schedule with {provider.name.split(' ')[0]} {provider.name.split(' ')[provider.name.split(' ').length - 1]}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Team CTA */}
          <div className="text-center mt-16">
            <div className="healthcare-card bg-gradient-to-br from-primary/5 to-secondary/5 max-w-2xl mx-auto">
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                Ready to Meet Your Healthcare Team?
              </h3>
              <p className="text-muted-foreground mb-6">
                Schedule a meet-and-greet appointment to get to know your provider and discuss your health goals.
              </p>
              <Button size="lg" className="btn-appointment">
                Schedule Your Meet & Greet
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8">Our Mission</h2>
            <blockquote className="text-2xl text-muted-foreground italic leading-relaxed mb-8">
              "To transform healthcare by providing accessible, personalized primary care that 
              empowers our community to achieve optimal health and wellness through compassionate, 
              evidence-based medicine and lasting patient relationships."
            </blockquote>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Compassionate Care</h3>
                <p className="text-muted-foreground">
                  We treat every patient with empathy, respect, and understanding.
                </p>
              </div>
              <div className="text-center">
                <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Quality Excellence</h3>
                <p className="text-muted-foreground">
                  We maintain the highest standards of medical care and safety.
                </p>
              </div>
              <div className="text-center">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Community Impact</h3>
                <p className="text-muted-foreground">
                  We're committed to improving the health of our entire community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">What Sets Us Apart</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're redefining primary care with innovative approaches that put your health, 
              convenience, and peace of mind at the center of everything we do.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Personalized Care</h3>
                <p className="text-muted-foreground">
                  Every treatment plan is tailored to your unique health needs, lifestyle, and goals.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Preventive Focus</h3>
                <p className="text-muted-foreground">
                  We emphasize prevention and early intervention to keep you healthy and avoid costly treatments.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Accessibility</h3>
                <p className="text-muted-foreground">
                  Same-day appointments, extended hours, and multiple convenient locations across DFW.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Affordability</h3>
                <p className="text-muted-foreground">
                  Transparent pricing, direct primary care options, and flexible payment solutions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Ready to Experience the Difference?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join the hundreds of families who have made Align Primary Care their trusted healthcare home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
              Schedule Your First Visit
            </Button>
            <Button variant="outline" size="lg" className="px-8">
              Learn About Our Services
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;