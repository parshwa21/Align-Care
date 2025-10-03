import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Shield, Users, Award, Stethoscope, Calendar } from "lucide-react";
import heroImage from "@/assets/womens-health-hero.jpg";
import consultationImage from "@/assets/annual-wellness-hero.jpg";
import equipmentImage from "@/assets/medical-equipment.jpg";

const WomensHealth = () => {
  return (
    <Layout>
      {/* SEO Meta Tags */}
      <title>Women's Health & Gynecology | Align Primary Care - Comprehensive Women's Care</title>
      <meta 
        name="description" 
        content="Comprehensive women's health and gynecology services including annual visits, PAP smears, HPV screening, mammograms, menopause treatment, and hormone therapy." 
      />
      <meta name="keywords" content="women's health, gynecology, PAP smears, HPV screening, mammograms, menopause, hormone therapy, PCOS, STD testing" />
      <link rel="canonical" href="/services/womens-health" />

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
            <div className="text-3xl font-bold">21+</div>
            <div className="text-sm opacity-90">Years Screening</div>
          </div>
        </div>
        
        <div className="absolute bottom-20 left-8 hidden lg:block animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white">
            <div className="text-3xl font-bold">95%</div>
            <div className="text-sm opacity-90">Patient Satisfaction</div>
          </div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6 animate-fade-in">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-4 py-2 text-sm font-medium">
                ✓ Comprehensive Women's Care
              </Badge>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Women's Health<br />
              <span className="text-white">& Gynecology</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-2xl">
              Comprehensive women's health services with personalized preventative care screening tailored to your medical history and lifestyle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-6 text-lg">
                <Calendar className="h-5 w-5 mr-2" />
                Schedule Women's Health Visit
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-background to-secondary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Women's Healthcare
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Personalized preventative health screening based on your medical history, family history, preferences, and lifestyle
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Annual Health Visits</h3>
              <p className="text-muted-foreground">
                Comprehensive yearly examinations following evidence-based guidelines for optimal health
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Preventative Screening</h3>
              <p className="text-muted-foreground">
                Early detection through PAP smears, HPV screening, mammograms, and osteoporosis screening
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Hormone & Reproductive Health</h3>
              <p className="text-muted-foreground">
                Menopause management, bio-identical hormone therapy, and reproductive health support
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
                {/* Preventative Screening Services */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Preventative Screening Services</CardTitle>
                    <CardDescription>
                      Early detection and prevention programs
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Comprehensive screening programs following evidence-based guidelines to detect potential health issues early when treatment is most effective.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        PAP smears starting at age 21
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        HPV screening at age 30
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Mammograms starting at age 40
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Osteoporosis screening
                      </li>
                    </ul>
                    <img 
                      src={consultationImage} 
                      alt="Women's health screening consultation"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </CardContent>
                </Card>

                {/* Reproductive Health Management */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                      <Heart className="w-6 h-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Reproductive Health Management</CardTitle>
                    <CardDescription>
                      Comprehensive reproductive health support
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Complete reproductive health services including contraception, STD prevention, and specialized condition management.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Oral contraceptive pills
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        STD testing and prevention
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        PCOS management
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Vaccination recommendations
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Menopause & Hormone Therapy */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                      <Stethoscope className="w-6 h-6 text-secondary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Menopause & Hormone Therapy</CardTitle>
                    <CardDescription>
                      Expert menopause evaluation and treatment
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Specialized menopause evaluation and treatment options including bio-identical hormone therapy tailored to your individual needs.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Comprehensive menopause evaluation
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Bio-identical hormone therapy
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Symptom management solutions
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Personalized treatment plans
                      </li>
                    </ul>
                    <img 
                      src={equipmentImage} 
                      alt="Medical equipment for women's health"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </CardContent>
                </Card>

                {/* Breast Health & Self-Examination */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Breast Health & Self-Examination</CardTitle>
                    <CardDescription>
                      Proactive breast health monitoring
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Comprehensive breast health program including education on monthly self-examinations and regular mammography screening.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Monthly breast exam education
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Self-examination techniques
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Mammography coordination
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Risk assessment guidance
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
                  <CardTitle className="text-xl text-foreground">Schedule Your Women's Health Visit</CardTitle>
                  <CardDescription>
                    Personalized care based on your medical history and lifestyle
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Schedule Annual Visit
                  </Button>
                  <Button variant="outline" className="w-full">
                    Discuss Treatment Options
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

              {/* Health Guidelines */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Health Guidelines</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <div className="font-medium text-foreground">Age 21+</div>
                    <div className="text-muted-foreground">PAP smear screening begins</div>
                  </div>
                  <div className="text-sm">
                    <div className="font-medium text-foreground">Age 30+</div>
                    <div className="text-muted-foreground">HPV screening recommended</div>
                  </div>
                  <div className="text-sm">
                    <div className="font-medium text-foreground">Age 40+</div>
                    <div className="text-muted-foreground">Annual mammogram screening</div>
                  </div>
                </CardContent>
              </Card>

              {/* Related Services */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Related Services</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start text-sm story-link">
                    Annual Wellness Care
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-sm story-link">
                    Hormone Replacement Therapy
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

export default WomensHealth;