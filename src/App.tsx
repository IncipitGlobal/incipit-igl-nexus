
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Documentation from "./pages/Documentation";
import HelpCenter from "./pages/HelpCenter";
import NotFound from "./pages/NotFound";
import Features from "./pages/Features";
import AboutUs from "./pages/AboutUs";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import LiveIPs from "./pages/LiveIPs";
import AffiliateProgram from "./pages/AffiliateProgram";
import Partnership from "./pages/Partnership";
import Licensing from "./pages/Licensing";
import ApiReference from "./pages/ApiReference";
import SuccessStories from "./pages/SuccessStories";
import Press from "./pages/Press";
import Security from "./pages/Security";
import LicensingTools from "./pages/LicensingTools";
import UseCases from "./pages/UseCases";
import Wallet from "./pages/Wallet";
import Partners from "./pages/Partners";
import CoCreation from "./pages/CoCreation";
import TenderDetail from "./pages/TenderDetail";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/docs" element={<Documentation />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/features" element={<Features />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/live-ips" element={<LiveIPs />} />
          <Route path="/affiliate-program" element={<AffiliateProgram />} />
          <Route path="/partnership" element={<Partnership />} />
          <Route path="/licensing" element={<Licensing />} />
          <Route path="/api-reference" element={<ApiReference />} />
          <Route path="/success-stories" element={<SuccessStories />} />
          <Route path="/press" element={<Press />} />
          <Route path="/security" element={<Security />} />
          <Route path="/licensing-tools" element={<LicensingTools />} />
          <Route path="/use-cases" element={<UseCases />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/co-creation" element={<CoCreation />} />
          <Route path="/co-creation/:id" element={<TenderDetail />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
