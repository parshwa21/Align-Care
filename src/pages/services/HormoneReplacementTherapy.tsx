import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Shield, Users, Award, Stethoscope, Scale } from "lucide-react";
import heroImage from "@/assets/hormone-replacement-hero.jpg";
import consultationImage from "@/assets/consultation-room.jpg";
import equipmentImage from "@/assets/medical-equipment.jpg";

const HormoneReplacementTherapy = () => {
  return (
    <Layout>
      {/* SEO Meta Tags */}
      <title>Hormone Replacement Therapy | Align Primary Care - HRT for Men & Women</title>
      <meta 
        name="description" 
        content="Comprehensive hormone replacement therapy (HRT) for men and women. Expert medical supervision to restore hormonal balance and improve quality of life." 
      />
      <meta name="keywords" content="hormone replacement therapy, HRT, menopause treatment, andropause treatment, hormone balance, estrogen therapy, testosterone therapy" />
      <link rel="canonical" href="/services/hormone-replacement-therapy" />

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
            <div className="text-2xl font-bold">HRT</div>
            <div className="text-sm">Expert</div>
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
            ✓ Restore Balance
          </Badge>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Hormone Replacement
            <span className="block text-accent">Therapy</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 animate-fade-in delay-200">
            Comprehensive hormone replacement therapy for men and women to restore balance and improve quality of life
          </p>
          <div className="flex justify-center animate-fade-in delay-400">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-colors">
              Schedule Hormone Evaluation
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-background to-secondary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Hormone Balance Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional hormone replacement therapy tailored for both men and women to address age-related hormone decline
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Scale className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Hormone Balance</h3>
              <p className="text-muted-foreground">
                Restore optimal hormone levels for improved energy, mood, and overall well-being
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Medical Supervision</h3>
              <p className="text-muted-foreground">
                Expert medical oversight with regular monitoring to ensure safe and effective treatment
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Personalized Care</h3>
              <p className="text-muted-foreground">
                Customized treatment plans designed specifically for your individual hormone needs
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
                {/* What is HRT */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Heart className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">What is Hormone Replacement Therapy?</CardTitle>
                    <CardDescription>
                      Personalized HRT treatment plans
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Hormone Replacement Therapy (HRT) is a treatment used to relieve symptoms of hormonal imbalance in both men and women. At Align Primary Care, we specialize in providing personalized HRT plans tailored to your specific needs.
                    </p>
                    <div className="bg-primary/5 rounded-lg p-4">
                      <h4 className="font-semibold text-primary mb-2">Benefits of HRT</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          Improved Quality of Life: Alleviates hot flashes, night sweats, mood swings
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          Bone Health: Reduces osteoporosis risk by maintaining bone density
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          Heart Health: Improves cholesterol levels and cardiovascular health
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          Blood Regulation: Maintains healthy blood pressure and sugar levels
                        </li>
                      </ul>
                    </div>
                    <img 
                      src={consultationImage} 
                      alt="Doctor consultation for hormone replacement therapy"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </CardContent>
                </Card>

                {/* HRT for Women */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                      <Heart className="w-6 h-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Estrogen Therapy</CardTitle>
                    <CardDescription>
                      For women who have had a hysterectomy
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Estrogen therapy is typically used for women who have had a hysterectomy. It helps in managing symptoms of menopause by replenishing estrogen levels in the body.
                    </p>
                    <div className="bg-accent/5 rounded-lg p-4">
                      <h4 className="font-semibold text-accent mb-2">Key Benefits</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                          Manages menopause symptoms effectively
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                          Replenishes natural estrogen levels
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                          Improves quality of life
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                          Supports overall wellness
                        </li>
                      </ul>
                    </div>
                    <img 
                      src={equipmentImage} 
                      alt="Medical equipment for hormone testing"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </CardContent>
                </Card>

                {/* HRT for Men */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                      <Stethoscope className="w-6 h-6 text-secondary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Progesterone Therapy</CardTitle>
                    <CardDescription>
                      Combined with estrogen for uterine protection
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Progesterone is often combined with estrogen in HRT for women who still have their uterus. It helps protect against endometrial cancer and balances the effects of estrogen.
                    </p>
                    <div className="bg-secondary/5 rounded-lg p-4">
                      <h4 className="font-semibold text-secondary mb-2">Protection Benefits</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                          Protects against endometrial cancer
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                          Balances estrogen effects
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                          Safe for women with uterus
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                          Comprehensive hormone balance
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Treatment Process */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Testosterone Therapy</CardTitle>
                    <CardDescription>
                      For men with low testosterone levels
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      For men, testosterone therapy helps in managing symptoms of low testosterone levels such as fatigue, depression, and decreased muscle mass.
                    </p>
                    <div className="bg-primary/5 rounded-lg p-4">
                      <h4 className="font-semibold text-primary mb-2">Treatment Benefits</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          Reduces fatigue and increases energy
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          Improves mood and reduces depression
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          Increases muscle mass and strength
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          Enhances overall quality of life
                        </li>
                      </ul>
                    </div>
                    <div className="mt-4 p-4 bg-accent/10 rounded-lg">
                      <p className="text-sm font-medium text-accent mb-2">Schedule Your Consultation Today</p>
                      <p className="text-sm text-muted-foreground">
                        Don't let hormonal imbalances affect your quality of life. Schedule a consultation with our specialists today and take the first step towards better health.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Contact Form */}
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Start Your HRT Journey</CardTitle>
                  <CardDescription>
                    Contact us today to learn more about hormone replacement therapy
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Schedule HRT Consultation
                  </Button>
                  <Button variant="outline" className="w-full">
                    Hormone Assessment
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
                    Many insurance plans cover hormone replacement therapy when medically necessary. Contact us to verify your coverage.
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
                    Testosterone Therapy
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-sm story-link">
                    Women's Health Services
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

export default HormoneReplacementTherapy;