import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Scale, Target, Heart, Award, Users, TrendingDown } from "lucide-react";
import heroImage from "@/assets/annual-wellness-hero.jpg";
import consultationImage from "@/assets/consultation-room.jpg";
import equipmentImage from "@/assets/medical-equipment.jpg";

const WeightLoss = () => {
  return (
    <Layout>
      {/* SEO Meta Tags */}
      <title>Weight Loss Management | Align Primary Care - MD Supervised Programs</title>
      <meta 
        name="description" 
        content="Comprehensive weight loss management with MD supervised personalized plans. Holistic approach including expert guidance, monitoring, and continuous support for long-term success." 
      />
      <meta name="keywords" content="weight loss management, MD supervised weight loss, personalized weight loss plans, medical weight loss, comprehensive healthcare" />
      <link rel="canonical" href="/services/weight-loss" />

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
            <div className="text-2xl font-bold">MD</div>
            <div className="text-sm">Supervised</div>
          </div>
        </div>
        
        <div className="absolute top-32 right-16 animate-fade-in delay-300">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
            <div className="text-2xl font-bold">100%</div>
            <div className="text-sm">Personalized</div>
          </div>
        </div>

        <div className="absolute bottom-32 left-16 animate-fade-in delay-500">
          <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
            ✓ Holistic Approach
          </Badge>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Weight Loss
            <span className="block text-accent">Management</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 animate-fade-in delay-200">
            Comprehensive MD supervised weight loss programs with personalized plans for long-term success
          </p>
          <div className="flex justify-center animate-fade-in delay-400">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-colors">
              Start Your Journey
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-background to-secondary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Weight Loss Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              More than just a diet - we provide a holistic approach with expert guidance, monitoring, and continuous support
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Scale className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">MD Supervised</h3>
              <p className="text-muted-foreground">
                Medical supervision ensures safe and effective weight loss with professional oversight
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Personalized Plans</h3>
              <p className="text-muted-foreground">
                Custom weight loss plans based on your health profile, preferences, and goals
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Holistic Approach</h3>
              <p className="text-muted-foreground">
                Comprehensive care addressing physical health, nutrition, and lifestyle factors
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
                {/* Comprehensive Weight Loss Management */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Comprehensive Weight Loss Management</CardTitle>
                    <CardDescription>
                      Holistic approach to sustainable weight loss
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Our weight loss management is more than just a diet. We provide a holistic approach that includes expert guidance, regular monitoring, and continuous support.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Expert medical guidance
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Regular progress monitoring
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Continuous support system
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Long-term success tools
                      </li>
                    </ul>
                    <img 
                      src={consultationImage} 
                      alt="Medical consultation for weight loss planning"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </CardContent>
                </Card>

                {/* MD Supervised Personalized Plans */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                      <Users className="w-6 h-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl text-foreground">MD Supervised Personalized Weight Loss Plans</CardTitle>
                    <CardDescription>
                      Individualized approach to weight management
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Every individual is different, and so is their weight loss journey. We create personalized weight loss plans based on your health profile, preferences, and goals.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Health profile assessment
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Personal preference consideration
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Goal-oriented planning
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Overall health improvement
                      </li>
                    </ul>
                    <img 
                      src={equipmentImage} 
                      alt="Medical equipment for health assessment"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </CardContent>
                </Card>

                {/* Weight Loss Journey Support */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                      <TrendingDown className="w-6 h-6 text-secondary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Professional Weight Loss Support</CardTitle>
                    <CardDescription>
                      Expert team guidance throughout your journey
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Our team of experienced professionals will help you navigate the challenges of weight loss and provide you with the tools you need for long-term success.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Experienced professional team
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Challenge navigation support
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Long-term success tools
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Continuous monitoring
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Health & Wellness Focus */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Heart className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Health & Wellness Partnership</CardTitle>
                    <CardDescription>
                      Your partner in achieving health goals
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      We prioritize your health and well-being with comprehensive healthcare services focused on personalized care for long-term wellness.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Comprehensive healthcare approach
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Personalized care focus
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Health and wellness goals
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Journey partnership
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Contact Form */}
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Start Your Weight Loss Journey</CardTitle>
                  <CardDescription>
                    Contact us today to learn more about our weight loss management program
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Schedule Consultation
                  </Button>
                  <Button variant="outline" className="w-full">
                    Learn About Programs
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

              {/* Insurance Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Insurance & Payment</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    We accept most major insurance plans for medical weight loss management.
                  </p>
                  <Button variant="outline" className="w-full text-sm">
                    Verify Insurance Coverage
                  </Button>
                </CardContent>
              </Card>

              {/* Related Services */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Related Services</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start text-sm story-link">
                    Annual Wellness Exams
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-sm story-link">
                    Diabetes Management
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-sm story-link">
                    Chronic Disease Management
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

export default WeightLoss;