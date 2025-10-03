import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, Shield, Users, Award, Stethoscope, TrendingUp } from "lucide-react";
import heroImage from "@/assets/testosterone-therapy-hero.jpg";
import consultationImage from "@/assets/consultation-room.jpg";
import equipmentImage from "@/assets/medical-equipment.jpg";

const TestosteroneTherapy = () => {
  return (
    <Layout>
      {/* SEO Meta Tags */}
      <title>Testosterone Therapy | Align Primary Care - Low T Treatment & TRT</title>
      <meta 
        name="description" 
        content="Testosterone replacement therapy (TRT) for men with low testosterone. Medically supervised treatment to restore energy, strength, and vitality." 
      />
      <meta name="keywords" content="testosterone therapy, TRT, low testosterone treatment, hormone replacement, male hormone therapy, testosterone replacement" />
      <link rel="canonical" href="/services/testosterone-therapy" />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)), url(${heroImage})` 
          }}
        />
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-fade-in">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
            <div className="text-2xl font-bold">TRT</div>
            <div className="text-sm">Specialist</div>
          </div>
        </div>
        
        <div className="absolute top-32 right-16 animate-fade-in delay-300">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
            <div className="text-2xl font-bold">MD</div>
            <div className="text-sm">Supervised</div>
          </div>
        </div>

        <div className="absolute bottom-32 left-16 animate-fade-in delay-500">
          <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
            ✓ Restore Vitality
          </Badge>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Testosterone
            <span className="block text-accent">Therapy</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 animate-fade-in delay-200">
            Medically supervised testosterone replacement therapy to restore energy, strength, and vitality in men
          </p>
          <div className="flex justify-center animate-fade-in delay-400">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-colors">
              Check Your T-Levels
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-background to-secondary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Testosterone Treatment
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional medical approach to diagnosing and treating low testosterone with personalized treatment plans
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Energy Restoration</h3>
              <p className="text-muted-foreground">
                Restore energy levels, combat fatigue, and improve overall vitality through optimized testosterone levels
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Safe Treatment</h3>
              <p className="text-muted-foreground">
                Medically supervised therapy with regular monitoring to ensure safe and effective treatment outcomes
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Performance Enhancement</h3>
              <p className="text-muted-foreground">
                Improve physical performance, muscle mass, and overall quality of life through hormone optimization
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
                {/* Understanding Low Testosterone */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Stethoscope className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Understanding Low Testosterone</CardTitle>
                    <CardDescription>
                      Signs, symptoms, and causes of low T
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Low testosterone (Low T) affects millions of men, causing symptoms that can significantly impact quality of life. Our comprehensive approach addresses the root causes and symptoms.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Fatigue and low energy
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Decreased muscle mass
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Mood changes and irritability
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Reduced libido and performance
                      </li>
                    </ul>
                    <img 
                      src={consultationImage} 
                      alt="Doctor consultation for testosterone therapy"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </CardContent>
                </Card>

                {/* Treatment Benefits */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                      <Award className="w-6 h-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Benefits of TRT</CardTitle>
                    <CardDescription>
                      Comprehensive health improvements
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Testosterone replacement therapy can help restore optimal hormone levels, leading to significant improvements in energy, strength, and overall well-being.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Increased energy and stamina
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Improved muscle mass and strength
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Enhanced mood and mental clarity
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Better sleep quality
                      </li>
                    </ul>
                    <img 
                      src={equipmentImage} 
                      alt="Medical equipment for testosterone testing"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </CardContent>
                </Card>

                {/* Treatment Options */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                      <Shield className="w-6 h-6 text-secondary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Treatment Options</CardTitle>
                    <CardDescription>
                      Multiple delivery methods available
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      We offer various testosterone delivery methods to find the best option for your lifestyle and preferences, all under careful medical supervision.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Testosterone injections
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Topical gels and creams
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Testosterone pellets
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Personalized dosing protocols
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Monitoring and Safety */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Monitoring & Safety</CardTitle>
                    <CardDescription>
                      Comprehensive medical oversight
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Our comprehensive monitoring program ensures safe and effective treatment with regular testing and adjustments to optimize your therapy.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Regular blood work monitoring
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Prostate health screening
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Cardiovascular health assessment
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Dose optimization protocols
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
                  <CardTitle className="text-xl text-foreground">Get Your T-Levels Checked</CardTitle>
                  <CardDescription>
                    Contact us today to schedule your testosterone evaluation
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Schedule T-Level Test
                  </Button>
                  <Button variant="outline" className="w-full">
                    Learn About TRT
                  </Button>
                  
                  <div className="pt-4 border-t space-y-3">
                    <div className="text-sm">
                      <div className="font-medium text-foreground">Phone</div>
                      <div className="text-muted-foreground">(214) 555-0100</div>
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
                    Many insurance plans cover testosterone therapy when medically necessary. Contact us to verify your coverage.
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
                    Bioidentical Hormone Therapy
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-sm story-link">
                    Hormone Replacement Therapy
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-sm story-link">
                    Weight Loss Management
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

export default TestosteroneTherapy;