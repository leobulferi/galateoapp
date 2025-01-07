import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AuthModalProvider } from './contexts/AuthModalContext';
import { LandingPage } from './components/LandingPage';
import { ProfileCreationPage } from './pages/ProfileCreation/ProfileCreationPage';
import { ProfilePreviewPage } from './pages/ProfilePreview/ProfilePreviewPage';
import { AboutPage } from './pages/AboutPage';
import { FAQPage } from './pages/FAQPage';
import { SecurityPage } from './pages/SecurityPage';
import { PricingPage } from './pages/PricingPage';
import { CreateProfileModal } from './components/profile/CreateProfileModal';

function App() {
  const [isProfileModalOpen, setProfileModalOpen] = useState(false);

  const handleOpenProfileModal = () => setProfileModalOpen(true);
  const handleCloseProfileModal = () => setProfileModalOpen(false);

  return (
    <Router>
      <AuthProvider>
        <AuthModalProvider>
          <Routes>
            <Route path="/" element={<LandingPage openProfileModal={handleOpenProfileModal} />} />
            <Route path="/create-profile" element={<ProfileCreationPage />} />
            <Route path="/profile" element={<ProfilePreviewPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/pricing" element={<PricingPage />} />
          </Routes>

          <CreateProfileModal
            isOpen={isProfileModalOpen}
            onClose={handleCloseProfileModal}
          />
        </AuthModalProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;