import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// --- Import Your Page Layouts & Components ---

// 1. Public Pages (from your drawing)
import PublicLayout from './components/PublicLayout';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import SignUpPage from './components/SignUpPage';
import ForgotPasswordPage from './components/ForgotPasswordPage';
// --- ADD THESE NEW IMPORTS ---
import ServicesPage from './components/ServicesPage';
import AboutPage from './components/AboutPage'; // Corrected path
import ContactPage from './components/ContactPage';

// 2. Protected App (for logged-in users)
import ProtectedRoute from './components/ProtectedRoute'; // The "gatekeeper"
import DashboardLayout from './components/DashboardLayout'; // The UI with sidebar

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/*
          ROUTE GROUP 1: PUBLIC PAGES
          These routes use the <PublicLayout> which shows your main navbar.
        */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          
          {/* --- UPDATE THESE ROUTES --- */}
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        {/*
          ROUTE GROUP 2: PROTECTED DASHBOARD
          This route is wrapped by <ProtectedRoute>. If the user is
          not logged in, they will be sent to the /login page.
        */}
        <Route 
          path="/dashboard/*"  // The "/*" means it handles all sub-routes
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;