import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const locations = [
    { name: 'Dallas - West Virginia', phone: '(214) 555-0101', fax: '(214) 555-0201' },
    { name: 'Dallas - Elam Road', phone: '(214) 555-0102', fax: '(214) 555-0202' },
    { name: 'Garland - Broadway', phone: '(214) 555-0103', fax: '(214) 555-0203' },
    { name: 'Carrollton - Trinity Mills', phone: '(214) 555-0104', fax: '(214) 555-0204' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent Successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      setFormData({ name: '', email: '', phone: '', location: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Contact
            <span className="bg-gradient-to-r from-primary to-trust bg-clip-text text-transparent"> Align Primary Care</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to start your healthcare journey with us? Get in touch today to schedule an appointment 
            or ask any questions about our services.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="healthcare-card">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Send Us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-foreground">
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full"
                      placeholder="(214) 555-0100"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="location" className="text-sm font-medium text-foreground">
                      Preferred Location
                    </label>
                    <select
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                    >
                      <option value="">Select a location</option>
                      {locations.map((location) => (
                        <option key={location.name} value={location.name}>
                          {location.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-appointment"
                  size="lg"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Main Contact */}
            <div className="healthcare-card">
              <h4 className="text-xl font-semibold text-foreground mb-4">Get in Touch</h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Main Line</p>
                    <p className="text-muted-foreground">(214) 555-0100</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <p className="text-muted-foreground">info@alignprimarycare.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-trust/10 rounded-lg flex items-center justify-center">
                    <Clock className="h-5 w-5 text-trust" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Hours</p>
                    <p className="text-muted-foreground text-sm">Mon-Fri: 8AM-6PM</p>
                    <p className="text-muted-foreground text-sm">Sat: 9AM-2PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Location Quick Links */}
            <div className="healthcare-card">
              <h4 className="text-xl font-semibold text-foreground mb-4">Our Locations</h4>
              <div className="space-y-3">
                {locations.map((location, index) => (
                  <div key={location.name} className="pb-3 border-b border-border last:border-b-0">
                    <p className="font-medium text-foreground text-sm">{location.name}</p>
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>Call: {location.phone}</span>
                      <span>Fax: {location.fax}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 hover:bg-secondary">
                <MapPin className="mr-2 h-4 w-4" />
                View All Locations
              </Button>
            </div>

            {/* Emergency Info */}
            <div className="healthcare-card bg-gradient-to-br from-red-50 to-red-100 border-red-200">
              <h4 className="text-lg font-semibold text-foreground mb-2">Medical Emergencies</h4>
              <p className="text-sm text-muted-foreground mb-4">
                For life-threatening emergencies, call 911 immediately.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span className="text-foreground">Same-day urgent appointments</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span className="text-foreground">Nurse triage line available</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span className="text-foreground">After-hours support</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-3">
              <Button className="w-full btn-appointment">
                Book Appointment Online
              </Button>
              <Button variant="outline" className="w-full hover:bg-secondary">
                Access Patient Portal
              </Button>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center fade-in">
          <div className="healthcare-card bg-gradient-to-br from-secondary/30 to-muted max-w-3xl mx-auto">
            <h3 className="text-xl font-semibold text-foreground mb-4">Response Time</h3>
            <p className="text-muted-foreground mb-4">
              We typically respond to all messages within 24 hours during business days. 
              For urgent medical needs, please call our main line or visit one of our locations.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="trust-badge">24hr Response</span>
              <span className="trust-badge">Same-Day Appointments</span>
              <span className="trust-badge">Multilingual Staff</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;