import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import BrowsePage from './components/BrowsePage';
import CreateListing from './components/CreateListing';
import ListingDetail from './components/ListingDetail';
import UserProfile from './components/UserProfile';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [selectedListingId, setSelectedListingId] = useState(null);

  const handleNavigate = (view, id = null) => {
    if (id !== null) {
      setSelectedListingId(id);
    }
    setCurrentView(view);
  };

  return (
    <>
      {currentView === 'landing' && <LandingPage onNavigate={handleNavigate} />}
      {currentView === 'signup' && <SignUp onSwitchToSignIn={() => handleNavigate('signin')} onNavigate={handleNavigate} />}
      {currentView === 'signin' && <SignIn onSwitchToSignUp={() => handleNavigate('signup')} onNavigate={handleNavigate} />}
      {currentView === 'browse' && <BrowsePage onNavigate={handleNavigate} />}
      {currentView === 'create-listing' && <CreateListing onNavigate={handleNavigate} />}
      {currentView === 'listing-detail' && <ListingDetail listingId={selectedListingId} onNavigate={handleNavigate} />}
      {currentView === 'profile' && <UserProfile onNavigate={handleNavigate} />}
      {currentView === 'admin' && <AdminPanel onNavigate={handleNavigate} />}
    </>
  );
}
