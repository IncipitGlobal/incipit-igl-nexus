import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/sonner';
import { UserProvider } from '@/contexts/UserContext';

// Layouts
import DashboardLayout from '@/layouts/DashboardLayout';

// Public Pages
import Index from '@/pages/Index';
import About from '@/pages/AboutUs';
import Features from '@/pages/Features';
import Pricing from '@/pages/Pricing';
import Contact from '@/pages/Contact';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import NotFound from '@/pages/NotFound';

// Dashboard Pages
import Dashboard from '@/pages/Dashboard';
import Profile from '@/pages/Profile';
import IPAssets from '@/pages/IPAssets';
import IPCatalog from '@/pages/IPCatalog';
import GlobalIPRegistry from '@/pages/GlobalIPRegistry';
import IPRegistry from '@/pages/IPRegistry';
import Services from '@/pages/Services';
import CoCreation from '@/pages/CoCreation';
import KnowledgeBase from '@/pages/KnowledgeBase';
import Licensing from '@/pages/Licensing';
import Wallet from '@/pages/Wallet';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/features" element={<Features />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Dashboard Routes */}
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="profile" element={<Profile />} />
                <Route path="ip-assets" element={<IPAssets />} />
                <Route path="ip-catalog" element={<IPCatalog />} />
                <Route path="global-ip-registry" element={<GlobalIPRegistry />} />
                <Route path="ip-registry" element={<IPRegistry />} />
                <Route path="services" element={<Services />} />
                <Route path="co-creation" element={<CoCreation />} />
                <Route path="knowledge-base" element={<KnowledgeBase />} />
                <Route path="licensing" element={<Licensing />} />
                <Route path="wallet" element={<Wallet />} />
              </Route>

              {/* 404 Page */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Toaster />
        </Router>
      </UserProvider>
    </QueryClientProvider>
  );
}

export default App;
