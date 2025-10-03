import { Heart, Shield, Users, Award, CheckCircle, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AboutSection = () => {
  const values = [
    {
      icon: Heart,
      title: 'Patient-Centered Care',
      description: 'Every decision we make puts our patients first, ensuring personalized treatment plans that address your unique healthcare needs.',
      color: 'text-red-500',
      bgColor: 'bg-red-50',
    },
    {
      icon: Shield,
      title: 'Excellence in Care',
      description: 'We maintain the highest standards of medical care through continuous education, advanced technology, and evidence-based practices.',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Users,
      title: 'Community Focus',
      description: 'Committed to improving the health of our DFW communities through accessible, comprehensive healthcare services.',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      icon: Award,
      title: 'Experienced Leadership',
      description: 'Our healthcare team brings decades of combined experience in primary care, preventive medicine, and specialized treatments.',
      color: 'text-trust',
      bgColor: 'bg-trust/10',
    },
  ];

  const achievements = [
    {
      number: '15+',
      label: 'Years of Service',
      description: 'Serving the DFW community',
    },
    {
      number: '4',
      label: 'Convenient Locations',
      description: 'Throughout the metroplex',
    },
    {
      number: '1000+',
      label: 'Happy Patients',
      description: 'Trust us with their care',
    },
    {
      number: '95%',
      label: 'Patient Satisfaction',
      description: 'Consistently high ratings',
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About
            <span className="bg-gradient-to-r from-primary to-trust bg-clip-text text-transparent"> Align Primary Care</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            "Committed to improving the health of our communities through experienced leadership and excellence in care."
          </p>
        </div>

        {/* Mission Statement */}
        <div className="mb-16">
          <div className="healthcare-card bg-gradient-to-br from-secondary/30 to-muted text-center max-w-4xl mx-auto">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Stethoscope className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">Our Mission</h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              At Align Primary Care, we believe that exceptional healthcare should be accessible, personal, 
              and focused on prevention. Our mission is to partner with you in achieving optimal health through 
              comprehensive care, innovative treatments, and a deep commitment to your wellbeing.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="trust-badge">Prevention-Focused</span>
              <span className="trust-badge">Personalized Care</span>
              <span className="trust-badge">Community-Driven</span>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h3 className="text-3xl font-semibold text-foreground text-center mb-12">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={value.title} className="healthcare-card slide-up" style={{ animationDelay: `${index * 150}ms` }}>
                <div className={`w-14 h-14 ${value.bgColor} rounded-xl flex items-center justify-center mb-4`}>
                  <value.icon className={`h-7 w-7 ${value.color}`} />
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-3">{value.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements & Stats */}
        <div className="mb-16">
          <h3 className="text-3xl font-semibold text-foreground text-center mb-12">Our Impact</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div key={achievement.label} className="text-center slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="healthcare-card">
                  <div className="text-4xl font-bold text-primary mb-2">{achievement.number}</div>
                  <div className="text-lg font-semibold text-foreground mb-1">{achievement.label}</div>
                  <div className="text-sm text-muted-foreground">{achievement.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What Sets Us Apart */}
        <div className="mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-semibold text-foreground">What Sets Us Apart</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Align Primary Care, we go beyond traditional healthcare delivery. 
                Our approach emphasizes building lasting relationships with our patients, 
                understanding your unique health goals, and providing the tools and support 
                you need to achieve optimal wellness.
              </p>
              
              <div className="space-y-4">
                {[
                  'Personalized treatment plans tailored to your individual needs',
                  'Direct access to healthcare providers when you need them most',
                  'Comprehensive preventive care to keep you healthy',
                  'State-of-the-art facilities with the latest medical technology',
                  'Insurance advocacy and transparent pricing',
                  'Same-day appointments for urgent healthcare needs',
                ].map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {/* Specialties */}
              <div className="healthcare-card">
                <h4 className="text-xl font-semibold text-foreground mb-4">Our Specialties</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="space-y-2">
                    <p className="font-medium text-foreground">Primary Care</p>
                    <p className="font-medium text-foreground">Preventive Medicine</p>
                    <p className="font-medium text-foreground">Chronic Disease Management</p>
                  </div>
                  <div className="space-y-2">
                    <p className="font-medium text-foreground">Cardiac Wellness</p>
                    <p className="font-medium text-foreground">Weight Management</p>
                    <p className="font-medium text-foreground">Hormone Therapy</p>
                  </div>
                </div>
              </div>

              {/* Team Excellence */}
              <div className="healthcare-card bg-gradient-to-br from-primary/5 to-trust/5">
                <h4 className="text-xl font-semibold text-foreground mb-4">Team Excellence</h4>
                <p className="text-muted-foreground mb-4">
                  Our healthcare professionals are committed to continuing education, 
                  staying current with the latest medical advances, and providing 
                  compassionate care that exceeds expectations.
                </p>
                <Button variant="outline" className="hover:bg-secondary">
                  Meet Our Team
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center fade-in">
          <div className="healthcare-card bg-gradient-to-br from-accent/5 to-secondary/20 max-w-3xl mx-auto">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Experience the Align Primary Care Difference
            </h3>
            <p className="text-muted-foreground mb-6">
              Join our community of patients who have chosen excellence in healthcare. 
              Schedule your consultation today and discover personalized care that puts you first.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="btn-appointment">
                Schedule Consultation
              </Button>
              <Button variant="outline" size="lg" className="hover:bg-secondary">
                Learn More About Our Care
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;