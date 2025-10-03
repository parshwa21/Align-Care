import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Shield, Users, Award, Stethoscope, Calendar } from "lucide-react";
import heroImage from "@/assets/bioidentical-hormone-hero.jpg";
import consultationImage from "@/assets/consultation-room.jpg";
import equipmentImage from "@/assets/medical-equipment.jpg";

const BioidenticalHormoneTherapy = () => {
  return (
    <Layout>
      {/* SEO Meta Tags */}
      <title>Bioidentical Hormone Therapy | Align Primary Care - Natural Hormone Balance</title>
      <meta 
        name="description" 
        content="Bioidentical hormone therapy using natural hormones to restore balance and improve quality of life. Expert medical supervision for safe and effective treatment." 
      />
      <meta name="keywords" content="bioidentical hormone therapy, natural hormone replacement, hormone balance, menopause treatment, andropause treatment" />
      <link rel="canonical" href="/services/bioidentical-hormone-therapy" />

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
            <div className="text-2xl font-bold">100%</div>
            <div className="text-sm">Natural</div>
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
            ✓ Personalized Treatment
          </Badge>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Bioidentical Hormone
            <span className="block text-accent">Therapy</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 animate-fade-in delay-200">
            Have you experienced fatigue, weight gain, lack of sex drive or other symptoms often associated with aging?
          </p>
          <p className="text-lg text-white/80 mb-8 animate-fade-in delay-300">
            Bio-identical hormone management can offer relief from these supposed "signs of aging," helping you feel healthy for longer.
          </p>
          <div className="flex justify-center animate-fade-in delay-400">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-colors">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-background to-secondary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Do You Have Hormone Imbalance?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The levels of hormones like estrogen, progesterone, testosterone, and cortisol can begin to decline when many men and women are in their mid-thirties.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Natural Formulation</h3>
              <p className="text-muted-foreground">
                Bioidentical hormones are derived from natural sources and are molecularly identical to your body's hormones
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Comprehensive Care</h3>
              <p className="text-muted-foreground">
                Complete hormone assessment, personalized treatment plans, and ongoing monitoring for optimal results
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Expert Guidance</h3>
              <p className="text-muted-foreground">
                Experienced medical professionals specializing in hormone therapy and optimization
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
                {/* What Are Bio-Identical Hormones */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Heart className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">What Are Bio-Identical Hormones?</CardTitle>
                    <CardDescription>
                      Understanding the difference from synthetic hormones
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Unlike synthetic hormones (Premarin, Prempro, Provera), bio-identical hormones are manufactured to have the exact same molecular structure as the hormones made by the human body.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      Because these compounds are natural, they are metabolized along the same metabolic pathways as the endogenous, or naturally produced hormones.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Exact molecular structure as natural hormones
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Metabolized naturally by the body
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Fewer side effects than synthetic hormones
                      </li>
                    </ul>
                    <img 
                      src={consultationImage} 
                      alt="Doctor consultation for hormone therapy"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </CardContent>
                </Card>

                {/* Symptoms We Treat */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                      <Award className="w-6 h-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Symptoms We Can Help With</CardTitle>
                    <CardDescription>
                      Signs of hormone imbalance we address
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Bio-identical hormone replacement therapy can relieve these symptoms by carefully monitoring and increasing hormone levels when necessary.
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Tiredness and chronic fatigue
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Changes in mood
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Hot flashes
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Night sweats
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Difficulty sleeping
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Memory loss
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Loss of libido
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Sexual dysfunction
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Anxiety and depression
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Weight gain
                      </div>
                    </div>
                    <img 
                      src={equipmentImage} 
                      alt="Medical equipment for hormone testing"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </CardContent>
                </Card>

                {/* How It Works */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                      <Stethoscope className="w-6 h-6 text-secondary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">How Bio-Identical Hormone Management Works</CardTitle>
                    <CardDescription>
                      Our comprehensive treatment approach
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Patients will undergo a complete evaluation and testing, including lab testing of current hormone levels (commonly called a "hormone panel").
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      When necessary, a precise dosage of bio-identical estrogen, progesterone and testosterone will be prescribed.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Complete evaluation and hormone panel testing
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Precise dosage of bio-identical hormones
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Careful monitoring and level checks
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Lowest possible dosage for symptom relief
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Hormone Pellets */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Hormone Pellets</CardTitle>
                    <CardDescription>
                      Convenient sub-dermal hormone delivery
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Hormone pellets are sub-dermal implants condensed into small pills about the size of a Tic Tac, typically placed through a tiny incision at or above the hip.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      Once implanted, the pellets slowly and consistently release hormones into the body, resulting in increased levels for 3-5 months. They naturally dissolve and don't need removal.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Size of a Tic Tac
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Lasts 3-5 months
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Naturally dissolves
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Consistent hormone release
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
                  <CardTitle className="text-xl text-foreground">Start Your Hormone Journey</CardTitle>
                  <CardDescription>
                    Contact us today to learn more about bioidentical hormone therapy
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Schedule Consultation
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
                    Bio-identical Hormone pellet therapy is not covered by Health insurance plans. We also work with patients to make diet and lifestyle changes that support optimal hormone balance.
                  </p>
                  <Button variant="outline" className="w-full text-sm">
                    Learn About Payment Options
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
                    Testosterone Therapy
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-sm story-link">
                    Hormone Replacement Therapy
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

export default BioidenticalHormoneTherapy;