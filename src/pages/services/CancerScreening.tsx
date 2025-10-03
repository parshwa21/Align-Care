import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";
import heroImage from '@/assets/consultation-room.jpg';
import { 
  Shield,
  Eye,
  Target,
  Award,
  Heart,
  Activity,
  CheckCircle,
  Phone,
  Clock,
  MapPin
} from "lucide-react";

const CancerScreening = () => {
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
                <CheckCircle className="w-4 h-4 mr-2" />
                USPSTF Recommended Screenings
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Cancer Screening
                <span className="block text-primary">& Prevention</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl leading-relaxed">
                Comprehensive screening programs and prevention strategies to detect cancer early when treatment is most effective
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button size="lg" className="text-lg px-8 py-4 h-auto">
                  Schedule Cancer Screening
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 py-4 h-auto bg-white/10 border-white/30 text-white hover:bg-white/20">
                  Learn More
                </Button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 gap-8 max-w-md">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50%</div>
                  <div className="text-gray-300 font-medium">Cancers Preventable</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">6+</div>
                  <div className="text-gray-300 font-medium">Screening Types</div>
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
                <Eye className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Early Detection</h3>
              <p className="text-muted-foreground leading-relaxed">
                Screening detects abnormalities before clinical symptoms appear, enabling intervention when treatment is most effective
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Prevention Focus</h3>
              <p className="text-muted-foreground leading-relaxed">
                Lifestyle modifications and risk factor reduction strategies that can prevent up to 50% of cancers
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Evidence-Based</h3>
              <p className="text-muted-foreground leading-relaxed">
                Following US Preventive Services Task Force (USPSTF) guidelines for proven screening effectiveness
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
              {/* Prevention Through Lifestyle */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Cancer Prevention Through Lifestyle</CardTitle>
                      <CardDescription>Evidence shows that 50% of cancers are preventable through basic lifestyle changes</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg mb-3">General Lifestyle Recommendations:</h4>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span>Avoid tobacco products</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span>Stay physically active</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span>Maintain a healthy weight</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span>Eat fruits, vegetables, and whole grains</span>
                        </li>
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg mb-3">Additional Protection:</h4>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span>Limit alcohol consumption</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span>Protect against STIs</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span>Avoid excess sun exposure</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span>Get regular cancer screenings</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 p-4 bg-secondary/30 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      <strong>Important:</strong> These lifestyle changes also protect against cardiovascular disease, stroke, and diabetes, making prevention even more compelling.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Comprehensive Screening Program */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Eye className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Comprehensive Screening Program</CardTitle>
                      <CardDescription>Age-appropriate screening schedule following USPSTF recommendations</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid gap-4">
                      <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-lg">
                        <div>
                          <h4 className="font-semibold">Cervical Cancer Screening</h4>
                          <p className="text-sm text-muted-foreground">Regular Pap smears and HPV testing</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">21+</div>
                          <div className="text-sm text-muted-foreground">Years old</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-lg">
                        <div>
                          <h4 className="font-semibold">Mammogram Screening</h4>
                          <p className="text-sm text-muted-foreground">Breast cancer detection</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">40+</div>
                          <div className="text-sm text-muted-foreground">Years old</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-lg">
                        <div>
                          <h4 className="font-semibold">Prostate Cancer Screening</h4>
                          <p className="text-sm text-muted-foreground">PSA testing and examination</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">50+</div>
                          <div className="text-sm text-muted-foreground">Years old</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-lg">
                        <div>
                          <h4 className="font-semibold">Colorectal Cancer Screening</h4>
                          <p className="text-sm text-muted-foreground">Colonoscopy and other methods</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">50+</div>
                          <div className="text-sm text-muted-foreground">Years old</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-lg">
                        <div>
                          <h4 className="font-semibold">Skin Cancer Screening</h4>
                          <p className="text-sm text-muted-foreground">Full-body skin examination</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">Annual</div>
                          <div className="text-sm text-muted-foreground">All ages</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-lg">
                        <div>
                          <h4 className="font-semibold">Lung Cancer Screening</h4>
                          <p className="text-sm text-muted-foreground">Low-dose CT for high-risk patients</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">Smokers</div>
                          <div className="text-sm text-muted-foreground">50-80 years</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Early Detection Benefits */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Target className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Early Detection Benefits</CardTitle>
                      <CardDescription>Why screening saves lives through early intervention</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-lg mb-4">Screening Advantages:</h4>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <Target className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Detects abnormalities before symptoms appear</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Target className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Allows intervention before cancer develops</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Target className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Catches cancer at early, treatable stages</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Target className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Significantly improves treatment outcomes</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-4">Treatment Benefits:</h4>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <Heart className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Less invasive treatment options</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Heart className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Higher survival rates</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Heart className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Better quality of life</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Heart className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>Reduced treatment costs</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* USPSTF Guidelines */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">USPSTF Guidelines Compliance</CardTitle>
                      <CardDescription>Evidence-based recommendations from leading medical experts</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed">
                      All screening examinations are performed according to the <strong>US Preventive Services Task Force (USPSTF)</strong> recommendations, 
                      ensuring you receive evidence-based care that has been proven effective in detecting cancer early and reducing mortality.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold text-lg">Why USPSTF Standards?</h4>
                        <ul className="space-y-2">
                          <li className="flex items-center gap-3">
                            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                            <span className="text-sm">Rigorous scientific review</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                            <span className="text-sm">Evidence-based recommendations</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                            <span className="text-sm">Regular updates with new research</span>
                          </li>
                        </ul>
                      </div>
                      
                      <div className="space-y-4">
                        <h4 className="font-semibold text-lg">Quality Assurance</h4>
                        <ul className="space-y-2">
                          <li className="flex items-center gap-3">
                            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                            <span className="text-sm">Proven mortality reduction</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                            <span className="text-sm">Cost-effective screening</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                            <span className="text-sm">Minimized false positives</span>
                          </li>
                        </ul>
                      </div>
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
                    Schedule Screening
                  </CardTitle>
                  <CardDescription>Book your cancer screening appointment</CardDescription>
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
                    <label className="text-sm font-medium mb-2 block">Message</label>
                    <Textarea placeholder="Any specific concerns or questions?" rows={3} />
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
                    <a href="/services/annual-wellness">
                      <Activity className="w-4 h-4 mr-2" />
                      Annual Wellness Exams
                    </a>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <a href="/services/diabetes">
                      <Heart className="w-4 h-4 mr-2" />
                      Diabetes Management
                    </a>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <a href="/services/hypertension">
                      <Activity className="w-4 h-4 mr-2" />
                      Hypertension Care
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

export default CancerScreening;