import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";
import heroImage from '@/assets/hero-healthcare.jpg';
import { 
  Stethoscope,
  BookOpen,
  Users,
  Award,
  Heart,
  Activity,
  CheckCircle,
  Phone,
  Clock,
  MapPin,
  Shield,
  TrendingUp,
  UserCheck
} from "lucide-react";

const ChronicDiseaseManagement = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen bg-background">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 min-h-screen flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <div className="inline-flex items-center bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 border border-primary/20">
                <Award className="w-4 h-4 mr-2" />
                Evidence-Based Internal Medicine
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Chronic Disease
                <span className="block text-primary">Management</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl leading-relaxed">
                Comprehensive adult internal medicine care using evidence-based practices and over 10 years of specialized experience
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button size="lg" className="text-lg px-8 py-4 h-auto">
                  Schedule Consultation
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 py-4 h-auto bg-white/10 border-white/30 text-white hover:bg-white/20">
                  Learn More
                </Button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 gap-8 max-w-md">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">10+</div>
                  <div className="text-gray-300 font-medium">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">10+</div>
                  <div className="text-gray-300 font-medium">Conditions Managed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Evidence-Based Medicine</h3>
              <p className="text-muted-foreground leading-relaxed">
                Clinical decisions guided by the best available research evidence for optimal patient outcomes
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Stethoscope className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Internal Medicine Expertise</h3>
              <p className="text-muted-foreground leading-relaxed">
                Specialized care for adult patients with comprehensive knowledge of internal medicine principles
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Comprehensive Care</h3>
              <p className="text-muted-foreground leading-relaxed">
                Holistic approach to managing multiple chronic conditions with coordinated treatment plans
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Service Cards */}
            <div className="lg:col-span-2 space-y-8">
              {/* Internal Medicine Expertise */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Stethoscope className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Internal Medicine Expertise</CardTitle>
                      <CardDescription>Over 10 years of specialized experience in adult medical care</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed">
                      As an Internal Medicine physician with over 10 years of experience, we specialize in the medical care of adults. 
                      Our practice is built on the foundation of <strong>Evidence-Based Medicine (EBM)</strong>, using the best available 
                      research evidence to guide clinical decision making and provide optimal care to our patients.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold text-lg">Our Approach:</h4>
                        <ul className="space-y-3">
                          <li className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                            <span>Evidence-based treatment protocols</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                            <span>Comprehensive patient assessment</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                            <span>Coordinated care management</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                            <span>Patient education and empowerment</span>
                          </li>
                        </ul>
                      </div>
                      
                      <div className="space-y-4">
                        <h4 className="font-semibold text-lg">Clinical Excellence:</h4>
                        <ul className="space-y-3">
                          <li className="flex items-center gap-3">
                            <Award className="w-5 h-5 text-primary flex-shrink-0" />
                            <span>Board-certified internal medicine</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <Award className="w-5 h-5 text-primary flex-shrink-0" />
                            <span>Continuous medical education</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <Award className="w-5 h-5 text-primary flex-shrink-0" />
                            <span>Research-informed practice</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <Award className="w-5 h-5 text-primary flex-shrink-0" />
                            <span>Quality outcome metrics</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Chronic Conditions Managed */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Heart className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Chronic Conditions We Manage</CardTitle>
                      <CardDescription>Comprehensive care for complex medical conditions</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg mb-3">Cardiovascular Conditions:</h4>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                          <Heart className="w-5 h-5 text-primary flex-shrink-0" />
                          <div>
                            <p className="font-medium">Hypertension</p>
                            <p className="text-sm text-muted-foreground">Blood pressure management</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                          <Heart className="w-5 h-5 text-primary flex-shrink-0" />
                          <div>
                            <p className="font-medium">Coronary Arterial Disease</p>
                            <p className="text-sm text-muted-foreground">Heart artery health</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                          <Heart className="w-5 h-5 text-primary flex-shrink-0" />
                          <div>
                            <p className="font-medium">Congestive Heart Failure</p>
                            <p className="text-sm text-muted-foreground">Heart function optimization</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                          <Heart className="w-5 h-5 text-primary flex-shrink-0" />
                          <div>
                            <p className="font-medium">Peripheral Vascular Disease</p>
                            <p className="text-sm text-muted-foreground">Circulation management</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg mb-3">Other Chronic Conditions:</h4>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                          <Activity className="w-5 h-5 text-primary flex-shrink-0" />
                          <div>
                            <p className="font-medium">Diabetes Management</p>
                            <p className="text-sm text-muted-foreground">Blood sugar control</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                          <Activity className="w-5 h-5 text-primary flex-shrink-0" />
                          <div>
                            <p className="font-medium">Thyroid Disease</p>
                            <p className="text-sm text-muted-foreground">Hormone regulation</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                          <Activity className="w-5 h-5 text-primary flex-shrink-0" />
                          <div>
                            <p className="font-medium">Asthma/COPD</p>
                            <p className="text-sm text-muted-foreground">Respiratory care</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                          <Activity className="w-5 h-5 text-primary flex-shrink-0" />
                          <div>
                            <p className="font-medium">Anemia</p>
                            <p className="text-sm text-muted-foreground">Blood health management</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 grid md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                      <Shield className="w-5 h-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="font-medium">Arthritis</p>
                        <p className="text-sm text-muted-foreground">Joint health and mobility</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                      <Shield className="w-5 h-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="font-medium">Osteoporosis</p>
                        <p className="text-sm text-muted-foreground">Bone density management</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Treatment Approach */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Evidence-Based Treatment Approach</CardTitle>
                      <CardDescription>Research-guided clinical decision making for optimal outcomes</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed">
                      Our evidence-based medicine approach ensures that every treatment decision is supported by the latest 
                      clinical research and proven medical protocols. This systematic approach to healthcare delivery focuses 
                      on measurable outcomes and patient-centered care.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold text-lg">Clinical Process:</h4>
                        <ul className="space-y-3">
                          <li className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-xs font-bold text-primary">1</span>
                            </div>
                            <div>
                              <p className="font-medium">Comprehensive Assessment</p>
                              <p className="text-sm text-muted-foreground">Thorough evaluation of medical history and current condition</p>
                            </div>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-xs font-bold text-primary">2</span>
                            </div>
                            <div>
                              <p className="font-medium">Evidence Review</p>
                              <p className="text-sm text-muted-foreground">Analysis of current research and clinical guidelines</p>
                            </div>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-xs font-bold text-primary">3</span>
                            </div>
                            <div>
                              <p className="font-medium">Personalized Treatment</p>
                              <p className="text-sm text-muted-foreground">Customized care plan based on individual needs</p>
                            </div>
                          </li>
                        </ul>
                      </div>
                      
                      <div className="space-y-4">
                        <h4 className="font-semibold text-lg">Quality Measures:</h4>
                        <ul className="space-y-3">
                          <li className="flex items-center gap-3">
                            <TrendingUp className="w-5 h-5 text-primary flex-shrink-0" />
                            <span>Outcome tracking and monitoring</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <TrendingUp className="w-5 h-5 text-primary flex-shrink-0" />
                            <span>Regular treatment plan reviews</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <TrendingUp className="w-5 h-5 text-primary flex-shrink-0" />
                            <span>Patient satisfaction metrics</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <TrendingUp className="w-5 h-5 text-primary flex-shrink-0" />
                            <span>Continuous quality improvement</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Patient-Centered Care */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <UserCheck className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Patient-Centered Care Model</CardTitle>
                      <CardDescription>Collaborative approach focusing on your individual health goals</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-lg mb-4">Our Commitment:</h4>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Individualized treatment plans tailored to your specific conditions and lifestyle</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Clear communication about your health status and treatment options</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Collaborative decision-making process with patient input</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Coordination with specialists and other healthcare providers</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-4">Support Services:</h4>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <Users className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Patient education resources and materials</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Users className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Regular follow-up appointments and monitoring</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Users className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>24/7 access for urgent medical concerns</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Users className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Care coordination with family members when appropriate</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Appointment Booking */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    Schedule Consultation
                  </CardTitle>
                  <CardDescription>Book your chronic disease management appointment</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Full Name</label>
                    <Input placeholder="Enter your full name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Phone Number</label>
                    <Input placeholder="Enter your phone number" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Preferred Date</label>
                    <Input type="date" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Current Conditions</label>
                    <Textarea placeholder="List any chronic conditions you'd like to discuss" rows={3} />
                  </div>
                  <Button className="w-full">
                    Book Appointment
                  </Button>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="w-5 h-5 text-primary" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-sm text-muted-foreground">(555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-sm text-muted-foreground">123 Healthcare Blvd</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">Hours</p>
                      <p className="text-sm text-muted-foreground">Mon-Fri: 8AM-6PM</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Related Services */}
              <Card>
                <CardHeader>
                  <CardTitle>Related Services</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <a href="/services/diabetes">
                      <Activity className="w-4 h-4 mr-2" />
                      Diabetes Management
                    </a>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <a href="/services/hypertension">
                      <Heart className="w-4 h-4 mr-2" />
                      Hypertension Care
                    </a>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <a href="/services/cancer-screening">
                      <Shield className="w-4 h-4 mr-2" />
                      Cancer Screening
                    </a>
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

export default ChronicDiseaseManagement;