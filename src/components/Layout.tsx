import { useState } from 'react';
import { Phone, MapPin, Calendar, Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = {
    simple: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Locations', href: '/locations' },
      { label: 'Contact', href: '/contact' },
    ],
    dropdowns: {
      services: [
        { label: 'Annual Wellness and Preventative Care', href: '/services/annual-wellness' },
        { label: 'Diabetes', href: '/services/diabetes' },
        { label: 'Hypertension', href: '/services/hypertension' },
        { label: 'Cancer Screening', href: '/services/cancer-screening' },
        { label: 'Chronic Disease Management', href: '/services/chronic-disease-management' },
        { label: 'Aesthetic Therapy Services', href: '/services/aesthetic-therapy' },
        { label: 'Women\'s Health & Gynecology', href: '/services/womens-health' },
        { label: 'Primary Care Physician', href: '#primary-care' },
        { label: 'Allergy Testing and Immunotherapy', href: '#allergy-testing' },
      ],
      therapy: [
        { label: 'Weight Loss Management', href: '/services/weight-loss' },
        { label: 'Bioidentical Hormone Therapy', href: '/services/bioidentical-hormone-therapy' },
        { label: 'Testosterone Therapy', href: '/services/testosterone-therapy' },
        { label: 'Hormone Replacement Therapy', href: '/services/hormone-replacement-therapy' },
      ],
    },
  };

  const [mobileDropdowns, setMobileDropdowns] = useState({
    services: false,
    therapy: false,
  });

  const toggleMobileDropdown = (key: keyof typeof mobileDropdowns) => {
    setMobileDropdowns(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4">
          {/* Top Bar */}
          <div className="hidden md:flex justify-between items-center py-2 text-sm text-muted-foreground border-b border-border">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>Call or Text: (214) 555-0100</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Serving DFW Metroplex</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="trust-badge">Same-Day Appointments</span>
            </div>
          </div>

          {/* Main Navigation */}
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center justify-center space-x-4">
              <h1 className="font-tex-gyre-termes text-4xl lg:text-5xl font-bold text-align-blue">
                Align
              </h1>
              <div className="w-px h-8 lg:h-10 bg-black"></div>
              <h2 className="font-glacial-indifference text-sm lg:text-base font-bold text-black">
                Primary Care
              </h2>
            </div>

            {/* Desktop Navigation */}
            <NavigationMenu className="hidden lg:flex">
              <NavigationMenuList className="space-x-2">
                {/* Simple navigation items */}
                <NavigationMenuItem>
                  <NavigationMenuLink 
                    href="/"
                    className={navigationMenuTriggerStyle()}
                  >
                    Home
                  </NavigationMenuLink>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuLink 
                    href="/about"
                    className={navigationMenuTriggerStyle()}
                  >
                    About
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Services Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Services</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-80 gap-3 p-4">
                      {navigationItems.dropdowns.services.map((item) => (
                        <NavigationMenuLink
                          key={item.label}
                          href={item.href}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium">{item.label}</div>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Therapy Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Therapy</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-80 gap-3 p-4">
                      {navigationItems.dropdowns.therapy.map((item) => (
                        <NavigationMenuLink
                          key={item.label}
                          href={item.href}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium">{item.label}</div>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink 
                    href="/locations"
                    className={navigationMenuTriggerStyle()}
                  >
                    Locations
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink 
                    href="/contact"
                    className={navigationMenuTriggerStyle()}
                  >
                    Contact
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center space-x-4">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-200 font-semibold px-6">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Appointment
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-background border-t border-border">
            <nav className="container mx-auto px-4 py-4 space-y-4">
              {/* Simple navigation items */}
              {navigationItems.simple.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-foreground hover:text-primary transition-colors duration-200 font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              
              {/* Services Dropdown */}
              <div className="space-y-2">
                <button
                  onClick={() => toggleMobileDropdown('services')}
                  className="flex items-center justify-between w-full text-foreground hover:text-primary transition-colors duration-200 font-medium py-2"
                >
                  Services
                  <ChevronDown className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    mobileDropdowns.services && "rotate-180"
                  )} />
                </button>
                {mobileDropdowns.services && (
                  <div className="pl-4 space-y-2">
                    {navigationItems.dropdowns.services.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block text-muted-foreground hover:text-primary transition-colors duration-200 py-1"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Therapy Dropdown */}
              <div className="space-y-2">
                <button
                  onClick={() => toggleMobileDropdown('therapy')}
                  className="flex items-center justify-between w-full text-foreground hover:text-primary transition-colors duration-200 font-medium py-2"
                >
                  Therapy
                  <ChevronDown className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    mobileDropdowns.therapy && "rotate-180"
                  )} />
                </button>
                {mobileDropdowns.therapy && (
                  <div className="pl-4 space-y-2">
                    {navigationItems.dropdowns.therapy.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block text-muted-foreground hover:text-primary transition-colors duration-200 py-1"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 space-y-3">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg font-semibold">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Appointment
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-muted mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-3">
                <h2 className="font-tex-gyre-termes text-2xl lg:text-3xl font-bold text-align-blue">
                  Align
                </h2>
                <div className="w-px h-6 lg:h-7 bg-black"></div>
                <h3 className="font-glacial-indifference text-xs lg:text-sm font-bold text-black">
                  Primary Care
                </h3>
              </div>
              <p className="text-muted-foreground">
                Committed to improving the health of our communities through experienced leadership and excellence in care.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Quick Links</h4>
              <nav className="space-y-2">
                {navigationItems.simple.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Services */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Our Services</h4>
              <div className="space-y-2 text-muted-foreground">
                <p>Direct Primary Care</p>
                <p>Cardiac Wellness</p>
                <p>Weight Loss Programs</p>
                <p>Chronic Disease Management</p>
                <p>Preventive Care</p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Contact Us</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>(214) 555-0100</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>DFW Metroplex</span>
                </div>
              </div>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg w-full font-semibold">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Appointment
              </Button>
            </div>
          </div>

          <div className="border-t border-border pt-8 mt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Align Primary Care. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;