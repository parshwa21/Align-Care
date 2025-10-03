import { Heart, Scale, Shield, Stethoscope, Thermometer, Syringe, Calendar, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ServicesSection = () => {
  const services = [
    {
      icon: Heart,
      title: 'Direct Primary Care',
      description: 'Comprehensive primary healthcare with personalized attention and direct physician access.',
      features: ['Annual physicals', 'Chronic condition management', 'Direct physician access', 'Comprehensive care plans'],
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Heart,
      title: 'Cardiac Wellness Program',
      description: 'Specialized heart health programs designed to prevent and manage cardiovascular conditions.',
      features: ['Heart health assessments', 'Cardiac risk screening', 'Lifestyle counseling', 'Monitoring programs'],
      color: 'text-red-500',
      bgColor: 'bg-red-50',
    },
    {
      icon: Scale,
      title: 'Weight Loss Program',
      description: 'Evidence-based weight management including Wegovy & Mounjaro treatments.',
      features: ['Wegovy injections', 'Mounjaro treatments', 'Nutritional counseling', 'Progress monitoring'],
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      icon: Shield,
      title: 'Chronic Disease Management',
      description: 'Comprehensive care for diabetes, hypertension, and other chronic conditions.',
      features: ['Diabetes management', 'Blood pressure control', 'Regular monitoring', 'Medication management'],
      color: 'text-trust',
      bgColor: 'bg-trust/10',
    },
    {
      icon: Thermometer,
      title: 'Hormone Replacement Therapy',
      description: 'Personalized hormone therapy to restore balance and improve quality of life.',
      features: ['Hormone testing', 'Customized treatment plans', 'Regular monitoring', 'Quality of life improvement'],
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Syringe,
      title: 'Preventive Care',
      description: 'Comprehensive preventive services including vaccinations and health screenings.',
      features: ['Annual wellness exams', 'Vaccinations', 'Health screenings', 'Preventive counseling'],
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-50',
    },
    {
      icon: Stethoscope,
      title: 'Minor Procedures',
      description: 'In-office procedures and routine checkups for your convenience.',
      features: ['Minor surgical procedures', 'Routine checkups', 'Diagnostic tests', 'Follow-up care'],
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Plus,
      title: 'Additional Services',
      description: 'Comprehensive healthcare services tailored to your individual needs.',
      features: ['Telemedicine consultations', 'Lab services', 'Referral coordination', 'Care management'],
      color: 'text-secondary-dark',
      bgColor: 'bg-secondary',
    },
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Comprehensive Healthcare
            <span className="bg-gradient-to-r from-primary to-trust bg-clip-text text-transparent"> Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From preventive care to specialized treatments, we offer a full range of healthcare services 
            designed to keep you healthy and address your unique medical needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <div key={service.title} className="healthcare-card group slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              {/* Service Icon */}
              <div className={`w-16 h-16 ${service.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className={`h-8 w-8 ${service.color}`} />
              </div>

              {/* Service Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Service Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Learn More Link */}
                <div className="pt-4 border-t border-border">
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary-dark hover:bg-primary/10 p-0 h-auto font-medium">
                    Learn More →
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center space-y-6 fade-in">
          <h3 className="text-2xl font-semibold text-foreground">
            Ready to Start Your Healthcare Journey?
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our experienced healthcare team is here to provide personalized care tailored to your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="btn-appointment">
              <Calendar className="mr-2 h-5 w-5" />
              Schedule Consultation
            </Button>
            <Button variant="outline" size="lg" className="hover:bg-secondary">
              View All Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;