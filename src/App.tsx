import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { UserProvider } from "@/contexts/UserContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

// Layouts
import DashboardLayout from "./layouts/DashboardLayout";
import AdminLayout from "./layouts/AdminLayout";
import MainLayout from "./layouts/MainLayout";

// Pages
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
import Partnership from "./pages/Partnership";
import SuccessStories from "./pages/SuccessStories";
import Press from "./pages/Press";
import Security from "./pages/Security";
import ApiReference from "./pages/ApiReference";
import LicensingTools from "./pages/LicensingTools";
import UseCases from "./pages/UseCases";
import Partners from "./pages/Partners";
import Contact from "./pages/Contact";
import Pricing from "./pages/Pricing";
import Services from "./pages/Services";
import ServiceProviderProfile from "./pages/ServiceProviderProfile";
import Auth from "./pages/Auth";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProfileSetup from "./pages/ProfileSetup";
import Dashboard from "./pages/Dashboard";
import IPCatalog from "./pages/IPCatalog";
import ServicesDashboard from "./pages/ServicesDashboard";
import CoCreationDashboard from "./pages/CoCreationDashboard";
import IPAssetManagement from "./pages/IPAssetManagement";
import IPAssets from "./pages/IPAssets";
import CreateIP from "./pages/CreateIP";
import IPRegistrationReceipt from "./pages/IPRegistrationReceipt";
import Profile from "./pages/Profile";
import IPProfile from "./pages/IPProfile";
import IPAIIntelligence from "./pages/IPAIIntelligence";
import AgreementBuilder from "./pages/AgreementBuilder";
import KnowledgeBase from "./pages/KnowledgeBase";
import KnowledgeArticle from "./pages/KnowledgeArticle";
import Wallet from "./pages/Wallet";
import GlobalIPRegistry from "./pages/GlobalIPRegistry";
import IPRegistry from "./pages/IPRegistry";
import IPPortfolio from "./pages/IPPortfolio";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminStaking from "./pages/admin/AdminStaking";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminSystem from "./pages/admin/AdminSystem";
import AdminOrganizations from "./pages/admin/AdminOrganizations";
import AdminCertificates from "./pages/admin/AdminCertificates";
import AdminApplications from "./pages/admin/AdminApplications";
import AdminIGLManagement from "./pages/admin/AdminIGLManagement";
import AdminMissions from "./pages/admin/AdminMissions";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminContentMagazine from "./pages/admin/AdminContentMagazine";
import AdminContentAuditLog from "./pages/admin/AdminContentAuditLog";
import AdminSitemapDebug from "./pages/admin/AdminSitemapDebug";

// Lazy loaded components
const LiveIPs = lazy(() => import("./pages/LiveIPs"));
const CoCreation = lazy(() => import("./pages/CoCreation"));
const TenderDetail = lazy(() => import("./pages/TenderDetail"));
const AffiliateProgram = lazy(() => import("./pages/AffiliateProgram"));
const Licensing = lazy(() => import("./pages/Licensing"));
const Onboarding = lazy(() => import("./pages/Onboarding"));
const ContentDashboard = lazy(() => import("./pages/ContentDashboard"));

// Loading fallback
const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-igl-purple mx-auto"></div>
      <p className="mt-4 text-gray-600">Loading...</p>
    </div>
  </div>
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <UserProvider>
      <BrowserRouter>
        <TooltipProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/docs" element={<Documentation />} />
              <Route path="/help" element={<HelpCenter />} />
              <Route path="/features" element={<Features />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsConditions />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/success-stories" element={<SuccessStories />} />
              <Route path="/press" element={<Press />} />
              <Route path="/security" element={<Security />} />
              <Route path="/api-reference" element={<ApiReference />} />
              <Route path="/partnership" element={<Partnership />} />
              <Route path="/partners" element={<Partners />} />
              <Route path="/partner" element={<Partners />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/provider/:id" element={<ServiceProviderProfile />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile-setup" element={
                <ProtectedRoute>
                  <ProfileSetup />
                </ProtectedRoute>
              } />
              <Route path="/use-cases" element={<UseCases />} />
              <Route path="/global-ip-registry" element={<GlobalIPRegistry />} />
              <Route path="/ip-portfolio" element={<IPPortfolio />} />
              
              {/* Lazy loaded public routes */}
              <Route path="/live-ips" element={
                <Suspense fallback={<LoadingFallback />}>
                  <LiveIPs />
                </Suspense>
              } />
              <Route path="/co-creation" element={
                <Suspense fallback={<LoadingFallback />}>
                  <CoCreation />
                </Suspense>
              } />
              <Route path="/co-creation/:id" element={
                <Suspense fallback={<LoadingFallback />}>
                  <TenderDetail />
                </Suspense>
              } />
              <Route path="/affiliate-program" element={
                <Suspense fallback={<LoadingFallback />}>
                  <AffiliateProgram />
                </Suspense>
              } />
              <Route path="/licensing" element={
                <Suspense fallback={<LoadingFallback />}>
                  <Licensing />
                </Suspense>
              } />
              <Route path="/licensing-tools" element={<LicensingTools />} />
              <Route path="/onboarding" element={
                <Suspense fallback={<LoadingFallback />}>
                  <Onboarding />
                </Suspense>
              } />
              {/* Protected Dashboard Routes */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <MainLayout />
                </ProtectedRoute>
              }>
                <Route element={<DashboardLayout />}>
                  <Route index element={<Dashboard />} />
                <Route path="profile" element={<Profile />} />
                <Route path="ip-management" element={<IPAssetManagement />} />
                <Route path="ip-assets" element={<IPAssets />} />
                <Route path="ip-management/create" element={<CreateIP />} />
                <Route path="ip-management/receipt/:id" element={<IPRegistrationReceipt />} />
                <Route path="ip-profile/:id" element={<IPProfile />} />
                <Route path="ip-registry" element={<IPRegistry />} />
                <Route path="licensing" element={<div>Licensing</div>} />
                <Route path="licensing/agreements" element={<div>Agreements Repository</div>} />
                <Route path="licensing/contracts" element={<div>Contracts Repository</div>} />
                <Route path="licensing/templates" element={<div>Templates</div>} />
                <Route path="licensing/signatures" element={<div>Signature Requests</div>} />
                <Route path="ip-catalog" element={<IPCatalog />} />
                <Route path="global-ip-registry" element={<GlobalIPRegistry />} />
                <Route path="agreement-builder" element={<AgreementBuilder />} />
                <Route path="knowledge-base" element={<KnowledgeBase />} />
                <Route path="knowledge-base/:slug" element={<KnowledgeArticle />} />
                <Route path="ip-monetization" element={<div>IP Monetization</div>} />
                <Route path="services" element={<ServicesDashboard />} />
                <Route path="co-creation" element={<CoCreationDashboard />} />
                <Route path="service-catalog" element={<div>Service Catalog</div>} />
                <Route path="compliance" element={<div>Compliance</div>} />
                <Route path="projects" element={<div>Projects</div>} />
                <Route path="accounting" element={<div>Accounting</div>} />
                <Route path="settings" element={<div>Settings</div>} />
                <Route path="wallet" element={<Wallet />} />
                <Route path="content" element={
                  <Suspense fallback={<LoadingFallback />}>
                    <ContentDashboard />
                  </Suspense>
                } />
                </Route>
              </Route>

              {/* Admin Routes */}
              <Route path="/admin" element={
                <ProtectedRoute requireRole="admin">
                  <AdminLayout />
                </ProtectedRoute>
              }>
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="organizations" element={<AdminOrganizations />} />
                <Route path="missions" element={<AdminMissions />} />
                <Route path="certificates" element={<AdminCertificates />} />
                <Route path="applications" element={<AdminApplications />} />
                <Route path="staking" element={<AdminStaking />} />
                <Route path="igl-management" element={<AdminIGLManagement />} />
                <Route path="analytics" element={<AdminAnalytics />} />
                <Route path="content-magazine" element={<AdminContentMagazine />} />
                <Route path="content-audit-log" element={<AdminContentAuditLog />} />
                <Route path="sitemap-debug" element={<AdminSitemapDebug />} />
                <Route path="system" element={<AdminSystem />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
              
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Toaster />
            <Sonner />
          </TooltipProvider>
        </BrowserRouter>
      </UserProvider>
  </QueryClientProvider>
);

export default App;
