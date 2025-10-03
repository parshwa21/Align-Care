import { Shield, DollarSign, Calendar, CheckCircle, Phone, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';

const InsuranceSection = () => {
  const acceptedPlans = [
    {
      icon: Shield,
      title: 'Medicare',
      description: 'We accept Medicare Advantage and Original Medicare plans.',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Shield,
      title: 'Medicaid',
      description: 'Accepted Medicaid plans for qualified patients.',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      icon: Shield,
      title: 'Marketplace Plans',
      description: 'Most ACA Marketplace insurance plans accepted.',
      color: 'text-trust',
      bgColor: 'bg-trust/10',
    },
    {
      icon: Shield,
      title: 'Commercial Insurance',
      description: 'Major commercial insurance providers accepted.',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-50',
    },
  ];


  return (
    <section id="insurance" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Insurance &
            <span className="bg-gradient-to-r from-primary to-trust bg-clip-text text-transparent"> Payment Options</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We accept most major insurance plans. 
            Quality healthcare should be accessible to everyone.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Insurance Plans */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-foreground">Accepted Insurance Plans</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {acceptedPlans.map((plan, index) => (
                  <div key={plan.title} className="healthcare-card slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                    <div className={`w-12 h-12 ${plan.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                      <plan.icon className={`h-6 w-6 ${plan.color}`} />
                    </div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">{plan.title}</h4>
                    <p className="text-muted-foreground text-sm">{plan.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Insurance Benefits */}
            <div className="healthcare-card bg-gradient-to-br from-secondary/30 to-muted">
              <h4 className="text-lg font-semibold text-foreground mb-4">Insurance Benefits</h4>
              <div className="space-y-3">
                {[
                  'Direct billing to your insurance',
                  'Pre-authorization assistance',
                  'Transparent cost estimates',
                  'Flexible payment plans available',
                  'Claims support and assistance',
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="healthcare-card bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20 mt-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <CreditCard className="h-6 w-6 text-accent" />
              </div>
              <h4 className="text-lg font-semibold text-foreground">Payment Methods</h4>
            </div>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>• Cash, Check, Credit/Debit Cards</p>
              <p>• HSA and FSA accounts accepted</p>
              <p>• Payment plans available</p>
              <p>• Online payment portal</p>
            </div>
          </div>
        </div>

        {/* Appointment Scheduling */}
        <div className="mt-16 healthcare-card bg-gradient-to-br from-primary/5 to-trust/5 text-center">
          <h3 className="text-2xl font-semibold text-foreground mb-4">Ready to Schedule Your Appointment?</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            We're here to provide quality healthcare that fits your needs and budget.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* New Patient */}
            <div className="healthcare-card">
              <h4 className="text-xl font-semibold text-foreground mb-4">New Patients</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Comprehensive Exam</span>
                  <span className="text-primary font-semibold">45-60 min</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Insurance Verification</span>
                  <CheckCircle className="h-5 w-5 text-accent" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Same-Day Availability</span>
                  <CheckCircle className="h-5 w-5 text-accent" />
                </div>
                <Button className="w-full btn-appointment mt-4">
                  <Calendar className="mr-2 h-5 w-5" />
                  Book New Patient Visit
                </Button>
              </div>
            </div>

            {/* Established Patients */}
            <div className="healthcare-card">
              <h4 className="text-xl font-semibold text-foreground mb-4">Established Patients</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Follow-up Visits</span>
                  <span className="text-primary font-semibold">15-30 min</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Online Scheduling</span>
                  <CheckCircle className="h-5 w-5 text-accent" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Urgent Same-Day</span>
                  <CheckCircle className="h-5 w-5 text-accent" />
                </div>
                <Button variant="outline" className="w-full mt-4 hover:bg-secondary">
                  <Phone className="mr-2 h-5 w-5" />
                  Call to Schedule
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-muted-foreground mb-4">
              Questions about insurance coverage or pricing? Our friendly staff is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="btn-appointment">
                <Phone className="mr-2 h-5 w-5" />
                Call: (214) 555-0100
              </Button>
              <Button variant="outline" size="lg" className="hover:bg-secondary">
                <DollarSign className="mr-2 h-5 w-5" />
                Get Cost Estimate
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsuranceSection;