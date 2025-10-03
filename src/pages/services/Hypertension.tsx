import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";
import heroImage from '@/assets/medical-equipment.jpg';
import { 
  Heart,
  Activity, 
  Shield, 
  Eye,
  Phone,
  Clock,
  MapPin,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const Hypertension = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Appointment request submitted! We'll contact you soon to confirm your blood pressure screening.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const features = [
    {
      icon: Heart,
      title: "Expert Monitoring",
      description: "Advanced blood pressure tracking and comprehensive cardiovascular assessment",
      gradient: "from-primary/20 to-accent/20"
    },
    {
      icon: Shield,
      title: "Preventive Care",
      description: "Early detection and proactive management of risk factors",
      gradient: "from-accent/20 to-secondary/20"
    },
    {
      icon: Activity,
      title: "Comprehensive Treatment",
      description: "Personalized treatment plans with lifestyle guidance and medication management",
      gradient: "from-secondary/20 to-primary/20"
    }
  ];

  const services = [
    {
      icon: Heart,
      title: "Understanding High Blood Pressure",
      description: "High blood pressure is a serious condition that increases your risk for heart attack, stroke, and kidney disease. Often called the 'silent killer,' it typically causes no symptoms but can have devastating consequences if left untreated.",
      features: [
        "Comprehensive explanation of systolic and diastolic pressure",
        "Risk factor identification and assessment", 
        "Understanding your blood pressure readings",
        "Long-term health impact prevention"
      ]
    },
    {
      icon: Eye,
      title: "Elevated Blood Pressure Warning",
      description: "Elevated blood pressure serves as an important warning sign. While not yet high blood pressure, it indicates your readings are higher than optimal for good health and require monitoring.",
      features: [
        "Early warning system for developing hypertension",
        "Preventive interventions to avoid progression",
        "Lifestyle modification recommendations",
        "Regular monitoring schedule establishment"
      ]
    },
    {
      icon: Activity,
      title: "Comprehensive Screening Program",
      description: "Following USPSTF guidelines, we provide systematic blood pressure screening for all adults 18 and older. Our simple, quick measurements are performed at most office visits.",
      features: [
        "Annual screening for adults with normal blood pressure",
        "Semi-annual screening for those with risk factors",
        "Screening for systolic pressure 120-129 mmHg",
        "Obesity and other risk factor assessments"
      ]
    },
    {
      icon: Shield,
      title: "Personalized Treatment Plans",
      description: "Our comprehensive approach includes medication management, lifestyle counseling, and ongoing monitoring to achieve optimal blood pressure control and prevent complications.",
      features: [
        "Evidence-based medication selection",
        "Dietary and exercise recommendations",
        "Stress management techniques",
        "Regular follow-up and adjustment"
      ]
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-primary/5">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)), url(${heroImage})` 
            }}
          />
          
          {/* Floating Stats */}
          <div className="absolute top-20 right-8 hidden lg:block animate-fade-in">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white">
              <div className="text-3xl font-bold">95%</div>
              <div className="text-sm opacity-90">Blood Pressure Control Rate</div>
            </div>
          </div>
          
          <div className="absolute bottom-20 left-8 hidden lg:block animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white">
              <div className="text-3xl font-bold">15+</div>
              <div className="text-sm opacity-90">Years Experience</div>
            </div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="mb-6 animate-fade-in">
                <div className="inline-flex items-center gap-2 bg-white/20 text-white border-white/30 px-4 py-2 rounded-full text-sm font-medium">
                  <Shield className="h-4 w-4" />
                  ✓ Comprehensive Hypertension Care
                </div>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Hypertension<br />
                <span className="text-white">Management</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-2xl">
                Expert blood pressure monitoring, early detection, and personalized treatment plans to protect your cardiovascular health.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-6 text-lg">
                  <Heart className="h-5 w-5 mr-2" />
                  Schedule Blood Pressure Check
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gradient-to-r from-background via-primary/5 to-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="border-primary/10 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group">
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Left Column - Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {/* Hero Images */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  <Card className="overflow-hidden border-primary/10 hover:border-primary/20 transition-colors group">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <Heart className="h-16 w-16 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-2">Advanced Blood Pressure Monitoring</h3>
                      <p className="text-muted-foreground text-sm">State-of-the-art equipment for accurate readings and comprehensive cardiovascular assessment.</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="overflow-hidden border-primary/10 hover:border-primary/20 transition-colors group">
                    <div className="aspect-video bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center">
                      <Shield className="h-16 w-16 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-2">Preventive Care Excellence</h3>
                      <p className="text-muted-foreground text-sm">Proactive approach to hypertension management and cardiovascular risk reduction.</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Service Cards */}
                <div className="space-y-8">
                  {services.map((service, index) => (
                    <Card key={index} className="border-primary/10 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group">
                      <CardContent className="p-8">
                        <div className="flex items-start gap-6">
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                            <service.icon className="h-7 w-7 text-primary" />
                          </div>
                          
                          <div className="flex-1">
                            <h3 className="text-2xl font-semibold mb-4 text-foreground">{service.title}</h3>
                            <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {service.features.map((feature, featureIndex) => (
                                <div key={featureIndex} className="flex items-start gap-3">
                                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                  <span className="text-sm text-muted-foreground">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="space-y-8">
                {/* Appointment Form */}
                <Card className="border-primary/20 shadow-lg shadow-primary/10">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4 text-center">Schedule Your Blood Pressure Check</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <Input
                        placeholder="Full Name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                      <Input
                        type="email"
                        placeholder="Email Address"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                      <Input
                        type="tel"
                        placeholder="Phone Number"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                      <Textarea
                        placeholder="Message (Optional)"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                      />
                      <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent">
                        Request Appointment
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <Card className="border-primary/10">
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-lg font-semibold">Contact Information</h3>
                    
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">(555) 123-4567</p>
                        <p className="text-sm text-muted-foreground">Main Office</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">Mon-Fri: 8AM-6PM</p>
                        <p className="text-sm text-muted-foreground">Sat: 9AM-2PM</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">Multiple Locations</p>
                        <p className="text-sm text-muted-foreground">Serving the community</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Other Services */}
                <Card className="border-primary/10">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Other Services</h3>
                    <div className="space-y-3">
                      {[
                        { name: "Annual Wellness Exams", href: "/services/annual-wellness" },
                        { name: "Diabetes Management", href: "/services/diabetes" },
                        { name: "Preventive Care", href: "/about" }
                      ].map((service, index) => (
                        <a 
                          key={index}
                          href={service.href}
                          className="flex items-center justify-between p-3 rounded-lg hover:bg-primary/5 transition-colors group"
                        >
                          <span className="text-sm font-medium">{service.name}</span>
                          <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Hypertension;
