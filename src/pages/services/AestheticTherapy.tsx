import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Users, Target, Award, Heart, Zap } from "lucide-react";
import heroImage from "@/assets/medical-equipment.jpg";
import consultationImage from "@/assets/consultation-room.jpg";
import equipmentImage from "@/assets/annual-wellness-hero.jpg";

const AestheticTherapy = () => {
  return (
    <Layout>
      {/* SEO Meta Tags */}
      <title>Aesthetic Therapy Services | Align Primary Care - Advanced Beauty Treatments</title>
      <meta 
        name="description" 
        content="Transform your look with premier aesthetic therapy services. Advanced facial treatments, non-surgical body contouring, anti-aging solutions, and custom aesthetic plans." 
      />
      <meta name="keywords" content="aesthetic therapy, facial treatments, body contouring, anti-aging, skin rejuvenation, beauty treatments, cosmetic procedures" />
      <link rel="canonical" href="/services/aesthetic-therapy" />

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
            <div className="text-2xl font-bold">Advanced</div>
            <div className="text-sm">Technology</div>
          </div>
        </div>
        
        <div className="absolute top-32 right-16 animate-fade-in delay-300">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
            <div className="text-2xl font-bold">Custom</div>
            <div className="text-sm">Plans</div>
          </div>
        </div>

        <div className="absolute bottom-32 left-16 animate-fade-in delay-500">
          <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
            ✓ Non-Invasive Treatments
          </Badge>
        </div>

        <div className="absolute bottom-32 right-16 animate-fade-in delay-700">
          <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
            ✓ Expert Care
          </Badge>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Aesthetic Therapy
            <span className="block text-accent">Services</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 animate-fade-in delay-200">
            Transform your look with premier aesthetic therapy services designed to enhance your natural beauty and boost your confidence
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in delay-400">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-colors">
              Schedule Consultation
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              View Treatments
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-background to-secondary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose Align Primary Care?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              High-quality aesthetic therapy backed by state-of-the-art technology and personalized care
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Advanced Technology</h3>
              <p className="text-muted-foreground">
                State-of-the-art equipment and cutting-edge techniques for optimal results
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Expert Professionals</h3>
              <p className="text-muted-foreground">
                Skilled team committed to helping you achieve your aesthetic goals
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-all hover-scale">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Personalized Care</h3>
              <p className="text-muted-foreground">
                Custom treatment plans tailored to your individual needs and goals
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
                {/* Advanced Facial Treatments */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Sparkles className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Advanced Facial Treatments</CardTitle>
                    <CardDescription>
                      Cutting-edge facial therapies for all skin concerns
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Rejuvenate your skin with our cutting-edge facial therapies that address a variety of skin concerns, from acne to aging.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Acne treatment solutions
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Anti-aging facial therapies
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Skin rejuvenation treatments
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Custom facial protocols
                      </li>
                    </ul>
                    <img 
                      src={consultationImage} 
                      alt="Advanced facial treatment consultation"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </CardContent>
                </Card>

                {/* Non-Surgical Body Contouring */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                      <Target className="w-6 h-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Non-Surgical Body Contouring</CardTitle>
                    <CardDescription>
                      Achieve a toned physique without invasive procedures
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Achieve a toned and sculpted physique without the need for invasive procedures. Our body contouring treatments target stubborn fat and enhance your body's natural curves.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Non-invasive fat reduction
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Body sculpting treatments
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Natural curve enhancement
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        Stubborn fat targeting
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Anti-Aging Solutions */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                      <Heart className="w-6 h-6 text-secondary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Anti-Aging Solutions</CardTitle>
                    <CardDescription>
                      Combat signs of aging with radiant skin treatments
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Combat the signs of aging with our range of non-invasive treatments that promote youthful, radiant skin.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Non-invasive anti-aging treatments
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Youthful skin promotion
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Radiant complexion enhancement
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        Age-defying protocols
                      </li>
                    </ul>
                    <img 
                      src={equipmentImage} 
                      alt="Anti-aging treatment equipment"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </CardContent>
                </Card>

                {/* Custom Aesthetic Plans */}
                <Card className="group hover:shadow-xl transition-all duration-300 hover-scale">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">Custom Aesthetic Plans</CardTitle>
                    <CardDescription>
                      Tailored treatment plans for optimal results
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      We create tailored treatment plans to ensure you receive the best results based on your individual needs and goals.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Personalized treatment design
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Individual needs assessment
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Goal-oriented planning
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Optimal results focus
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
                  <CardTitle className="text-xl text-foreground">Transform Your Look Today</CardTitle>
                  <CardDescription>
                    Schedule a consultation and discover how our aesthetic therapy services can enhance your beauty
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Schedule Consultation
                  </Button>
                  <Button variant="outline" className="w-full">
                    View Treatment Options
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

              {/* Treatment Benefits */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Treatment Benefits</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <div className="font-medium text-foreground">✓ Non-Invasive Procedures</div>
                    <div className="text-muted-foreground">Safe treatments with minimal downtime</div>
                  </div>
                  <div className="text-sm">
                    <div className="font-medium text-foreground">✓ Natural-Looking Results</div>
                    <div className="text-muted-foreground">Enhance your natural beauty</div>
                  </div>
                  <div className="text-sm">
                    <div className="font-medium text-foreground">✓ Expert Care</div>
                    <div className="text-muted-foreground">Highest standard of aesthetic therapy</div>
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
                    Weight Loss Management
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-sm story-link">
                    Annual Wellness Care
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

export default AestheticTherapy;