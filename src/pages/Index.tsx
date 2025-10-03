import Layout from '@/components/Layout';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import LocationsSection from '@/components/LocationsSection';
import InsuranceSection from '@/components/InsuranceSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <LocationsSection />
      <InsuranceSection />
      <AboutSection />
      <ContactSection />
    </Layout>
  );
};

export default Index;
