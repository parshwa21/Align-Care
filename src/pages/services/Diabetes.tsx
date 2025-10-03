import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Activity, 
  Heart, 
  Shield, 
  Stethoscope, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Eye,
  Target,
  TrendingUp
} from 'lucide-react';
import heroImage from '@/assets/hero-healthcare.jpg';
import consultationRoom from '@/assets/consultation-room.jpg';
import medicalEquipment from '@/assets/medical-equipment.jpg';

const Diabetes = () => {
  return (
    <Layout>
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
            <div className="text-sm opacity-90">Success Rate</div>
          </div>
        </div>
        
        <div className="absolute bottom-20 left-8 hidden lg:block animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white">
            <div className="text-3xl font-bold">10+</div>
            <div className="text-sm opacity-90">Years Experience</div>
          </div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6 animate-fade-in">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-4 py-2 text-sm font-medium">
                ✓ Comprehensive Diabetes Care
              </Badge>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Diabetes<br />
              <span className="text-white">Management</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-2xl">
              Expert diabetes care with personalized treatment plans, continuous monitoring, and comprehensive support for Type 1 and Type 2 diabetes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-6 text-lg">
                <Calendar className="h-5 w-5 mr-2" />
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-background to-secondary/20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
              <div className="mb-6">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Activity className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Expert Monitoring</h3>
              <p className="text-muted-foreground leading-relaxed">
                Advanced glucose monitoring and continuous tracking to maintain optimal blood sugar levels.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
              <div className="mb-6">
                <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Heart className="h-8 w-8 text-accent" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Comprehensive Care</h3>
              <p className="text-muted-foreground leading-relaxed">
                Complete diabetes management including nutrition counseling, medication management, and lifestyle support.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/10 to-secondary/5 p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
              <div className="mb-6">
                <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Shield className="h-8 w-8 text-secondary" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Technology-Driven</h3>
              <p className="text-muted-foreground leading-relaxed">
                Latest diagnostic tools and digital health monitoring for precise diabetes management.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Hero Images */}
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                <div className="group relative overflow-hidden rounded-2xl">
                  <img 
                    src={medicalEquipment} 
                    alt="Advanced diabetes monitoring equipment" 
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-xl font-bold mb-2">Advanced Monitoring</h3>
                    <p className="text-sm opacity-90">State-of-the-art glucose monitoring technology</p>
                  </div>
                </div>
                <div className="group relative overflow-hidden rounded-2xl">
                  <img 
                    src={consultationRoom} 
                    alt="Diabetes consultation with healthcare provider" 
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-xl font-bold mb-2">Expert Consultation</h3>
                    <p className="text-sm opacity-90">Personalized care plans with diabetes specialists</p>
                  </div>
                </div>
              </div>

              {/* Service Cards */}
              <div className="space-y-8">
                <Card className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                        <Target className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-foreground">Types of Diabetes</CardTitle>
                        <CardDescription>Understanding Type 1 and Type 2 Diabetes</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="bg-accent/5 rounded-lg p-4">
                        <h4 className="font-semibold text-accent mb-2">Type 1 Diabetes</h4>
                        <p className="text-muted-foreground">
                          The pancreas does not make enough insulin. This autoimmune condition typically develops in childhood or young adulthood and requires lifelong insulin therapy.
                        </p>
                      </div>
                      <div className="bg-secondary/5 rounded-lg p-4">
                        <h4 className="font-semibold text-secondary mb-2">Type 2 Diabetes</h4>
                        <p className="text-muted-foreground">
                          The pancreas doesn't make enough insulin, or the body becomes resistant to insulin. This is the most common form of diabetes and can often be managed through lifestyle changes and medication.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-accent overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-accent/5 to-transparent">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                        <Eye className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-foreground">Symptoms Recognition</CardTitle>
                        <CardDescription>Early Detection & Annual Screening</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-muted-foreground mb-4">
                      Most patients with type 2 diabetes are asymptomatic, making regular screening essential. Classic symptoms include:
                    </p>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-muted-foreground">
                          <div className="w-2 h-2 bg-accent rounded-full" />
                          Frequent urination (polyuria)
                        </li>
                        <li className="flex items-center gap-2 text-muted-foreground">
                          <div className="w-2 h-2 bg-accent rounded-full" />
                          Excessive thirst (polydipsia)
                        </li>
                        <li className="flex items-center gap-2 text-muted-foreground">
                          <div className="w-2 h-2 bg-accent rounded-full" />
                          Night-time urination (nocturia)
                        </li>
                      </ul>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-muted-foreground">
                          <div className="w-2 h-2 bg-accent rounded-full" />
                          Blurred vision
                        </li>
                        <li className="flex items-center gap-2 text-muted-foreground">
                          <div className="w-2 h-2 bg-accent rounded-full" />
                          Unexplained weight loss
                        </li>
                        <li className="flex items-center gap-2 text-muted-foreground">
                          <div className="w-2 h-2 bg-accent rounded-full" />
                          Fatigue
                        </li>
                      </ul>
                    </div>
                    <div className="mt-6 p-4 bg-primary/5 rounded-lg">
                      <p className="font-semibold text-primary mb-2">Importance of Annual Screening</p>
                      <p className="text-muted-foreground">
                        Regular screening is crucial as symptoms often go unnoticed until blood glucose levels are significantly elevated. Early detection leads to better outcomes and prevents complications.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-secondary overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-secondary/5 to-transparent">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center">
                        <Stethoscope className="h-6 w-6 text-secondary" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-foreground">Advanced Treatment Options</CardTitle>
                        <CardDescription>Comprehensive Diabetes Management</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-muted-foreground mb-6">
                      Our comprehensive treatment approach includes education, complication evaluation, and personalized care plans tailored to your individual needs.
                    </p>
                    <div className="grid gap-4">
                      <div className="flex items-start gap-4 p-4 bg-background border rounded-lg">
                        <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center mt-1">
                          <Activity className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Glycemic Control</h4>
                          <p className="text-sm text-muted-foreground">Achieving near-normal blood glucose levels through medication optimization and lifestyle modifications.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 p-4 bg-background border rounded-lg">
                        <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center mt-1">
                          <Heart className="h-4 w-4 text-accent" />
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Cardiovascular Risk Management</h4>
                          <p className="text-sm text-muted-foreground">Comprehensive assessment and management of heart disease risk factors associated with diabetes.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 p-4 bg-background border rounded-lg">
                        <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center mt-1">
                          <Shield className="h-4 w-4 text-secondary" />
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Complication Prevention</h4>
                          <p className="text-sm text-muted-foreground">Regular screening for microvascular and macrovascular complications to prevent long-term health issues.</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-trust overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-trust/5 to-transparent">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-trust/20 rounded-xl flex items-center justify-center">
                        <TrendingUp className="h-6 w-6 text-trust" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-foreground">Continuous Care & Monitoring</CardTitle>
                        <CardDescription>Long-term Success Through Ongoing Support</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-muted-foreground mb-6">
                      Diabetes requires continuous treatment and monitoring. Our team provides ongoing support to help you maintain optimal health and quality of life.
                    </p>
                    <div className="bg-trust/5 rounded-lg p-6">
                      <h4 className="font-semibold text-trust mb-3">Personalized Care Approach</h4>
                      <p className="text-muted-foreground mb-4">
                        All treatments are carefully tailored based on individual factors including age, life expectancy, comorbidities, and personal health goals.
                      </p>
                      <div className="grid sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Regular Monitoring:</span>
                          <p className="text-muted-foreground">Ongoing glucose tracking and medication adjustments</p>
                        </div>
                        <div>
                          <span className="font-medium">Education & Support:</span>
                          <p className="text-muted-foreground">Comprehensive diabetes education and lifestyle counseling</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-8">
              {/* Appointment Form */}
              <Card className="sticky top-8">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Calendar className="h-5 w-5 text-primary" />
                    Request Consultation
                  </CardTitle>
                  <CardDescription>Schedule your diabetes consultation today</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <form className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="Enter your name" />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="Enter your email" />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" placeholder="Enter your phone number" />
                    </div>
                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea id="message" placeholder="Tell us about your needs..." rows={3} />
                    </div>
                    <Button className="w-full bg-gradient-to-r from-primary to-accent text-white">
                      Schedule Consultation
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Phone className="h-4 w-4 text-primary" />
                    <span>(555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Mail className="h-4 w-4 text-primary" />
                    <span>diabetes@healthcare.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>123 Healthcare Blvd, Medical City</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>Mon-Fri: 8AM-6PM</span>
                  </div>
                </CardContent>
              </Card>

              {/* Other Services */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Other Services</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <a href="/services/annual-wellness" className="block p-3 rounded-lg hover:bg-muted transition-colors">
                    <div className="font-medium text-foreground">Annual Wellness</div>
                    <div className="text-sm text-muted-foreground">Preventative care and routine check-ups</div>
                  </a>
                  <a href="#" className="block p-3 rounded-lg hover:bg-muted transition-colors">
                    <div className="font-medium text-foreground">Cardiology</div>
                    <div className="text-sm text-muted-foreground">Heart health and cardiovascular care</div>
                  </a>
                  <a href="#" className="block p-3 rounded-lg hover:bg-muted transition-colors">
                    <div className="font-medium text-foreground">Primary Care</div>
                    <div className="text-sm text-muted-foreground">Comprehensive primary healthcare</div>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Diabetes;
