import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import './i18n/config'
import { MultiRoleAuthProvider } from './contexts/MultiRoleAuthContext'
import { HelmetProvider } from 'react-helmet-async'

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <MultiRoleAuthProvider>
      <App />
    </MultiRoleAuthProvider>
  </HelmetProvider>
);
