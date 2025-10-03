import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import AnnualWellness from "./pages/services/AnnualWellness";
import Diabetes from "./pages/services/Diabetes";
import Hypertension from "./pages/services/Hypertension";
import CancerScreening from "./pages/services/CancerScreening";
import ChronicDiseaseManagement from "./pages/services/ChronicDiseaseManagement";
import WeightLoss from "./pages/services/WeightLoss";
import AestheticTherapy from "./pages/services/AestheticTherapy";
import WomensHealth from "./pages/services/WomensHealth";
import BioidenticalHormoneTherapy from "./pages/services/BioidenticalHormoneTherapy";
import TestosteroneTherapy from "./pages/services/TestosteroneTherapy";
import HormoneReplacementTherapy from "./pages/services/HormoneReplacementTherapy";
import Locations from "./pages/Locations";
import Contact from "./pages/Contact";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services/annual-wellness" element={<AnnualWellness />} />
          <Route path="/services/diabetes" element={<Diabetes />} />
          <Route path="/services/hypertension" element={<Hypertension />} />
          <Route path="/services/cancer-screening" element={<CancerScreening />} />
          <Route path="/services/chronic-disease-management" element={<ChronicDiseaseManagement />} />
          <Route path="/services/weight-loss" element={<WeightLoss />} />
          <Route path="/services/aesthetic-therapy" element={<AestheticTherapy />} />
          <Route path="/services/womens-health" element={<WomensHealth />} />
          <Route path="/services/bioidentical-hormone-therapy" element={<BioidenticalHormoneTherapy />} />
          <Route path="/services/testosterone-therapy" element={<TestosteroneTherapy />} />
          <Route path="/services/hormone-replacement-therapy" element={<HormoneReplacementTherapy />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
