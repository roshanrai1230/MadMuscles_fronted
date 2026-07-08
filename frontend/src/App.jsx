import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import Home from './pages/Home';
import Quiz from './pages/Quiz';
import Checkout from './pages/Checkout';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import Login from './pages/Login';
import AboutUs from './pages/AboutUs';
import Help from './pages/Help';
import RefundPolicy from './pages/RefundPolicy';
import ReviewPolicy from './pages/ReviewPolicy';
import CookiePolicy from './pages/CookiePolicy';
import SubscriptionTerms from './pages/SubscriptionTerms';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import { Dumbbell, Menu, X, Flame, Check, ChevronRight, ChevronDown, ChevronLeft } from 'lucide-react';
import logoImg from './main-img/logo.svg';

const languages = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'عربي' },
  { code: 'es', label: 'Español' },
  { code: 'de', label: 'Deutsch' },
  { code: 'fr', label: 'Français' },
  { code: 'it', label: 'Italiano' },
  { code: 'ja', label: '日本語' },
  { code: 'pl', label: 'Polski' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'vi', label: 'Việt Nam' },
  { code: 'pt', label: 'Português' },
  { code: 'zh-hans', label: '简体中文' },
  { code: 'zh-hant', label: '繁體中文' },
  { code: 'ko', label: '한국어' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'el', label: 'Ελληνικά' }
];

function Navbar() {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [currentView, setCurrentView] = useState('main');

  // Hide header on Checkout screens to optimize conversions
  const hideHeader = ['/checkout'].includes(location.pathname);
  if (hideHeader) return null;

  const handleLanguageSelect = (langLabel) => {
    setLanguage(langLabel);
    setLangDropdownOpen(false);
  };

  return (
    <nav className="bg-transparent fixed top-0 left-0 right-0 z-40">
      <div className="w-full px-6 h-16 flex items-center justify-between relative">
        
        {/* Brand Logo matching the screenshots exactly */}
        <Link to="/" className="flex items-center select-none">
          <img src={logoImg} alt="MadMuscles Logo" className="h-8 w-auto" />
        </Link>

        {/* Right side controls matching screenshots */}
        <div className="flex items-center gap-6 text-lg font-semibold relative">
          {/* Help Link */}
          <Link to="/help" className="text-neutral-300 hover:text-white transition-colors cursor-pointer">
            {t('help')}
          </Link>

          {/* English Language Dropdown Button */}
          <div className="relative">
            <button 
              onClick={() => {
                setLangDropdownOpen(!langDropdownOpen);
                setMobileMenuOpen(false);
              }}
              className="text-neutral-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1 font-semibold"
            >
              {language}
            </button>

            {/* Language Scrollable List Dropdown matching reference styling */}
            {langDropdownOpen && (
              <div className="absolute right-0 mt-3 w-64 bg-[#1a1a1c] border border-neutral-800 rounded-xl overflow-hidden shadow-2xl z-50 flex flex-col">
                <div className="max-h-80 overflow-y-auto scrollbar-thin">
                  {languages.map((lang) => {
                    const isSelected = language === lang.label;
                    return (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageSelect(lang.label)}
                        className={`w-full text-left px-5 py-3.5 text-sm font-medium transition-colors flex items-center justify-between border-b border-neutral-800/50 last:border-0 cursor-pointer ${
                          isSelected 
                            ? 'bg-[#29292c] text-white' 
                            : 'text-neutral-300 hover:bg-[#222225] hover:text-white'
                        }`}
                      >
                        <span>{lang.label}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#FF5A25]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Hamburger Menu Toggle Button */}
          <button 
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              setLangDropdownOpen(false);
              setCurrentView('main');
            }}
            className="p-2 text-neutral-400 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Slide-out Drawer Backdrop */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 transition-opacity" 
          onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }}
        ></div>
      )}

      {/* Slide-out Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed top-0 right-0 h-screen w-[280px] sm:w-[320px] bg-[#1a1a1c] z-50 shadow-2xl p-6 flex flex-col transition-all duration-300 transform">
          {currentView === 'main' && (
            <>
              {/* Close Button Row */}
              <div className="flex justify-end mb-8">
                <button 
                  onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }} 
                  className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Links vertical list */}
              <div className="flex flex-col text-white text-lg font-medium">
                <button 
                  onClick={() => setCurrentView('terms_policies')} 
                  className="flex justify-between items-center py-4 border-b border-neutral-800/80 hover:text-[#FF5A25] transition-colors w-full font-medium text-left cursor-pointer"
                >
                  <span>Terms & Policies</span>
                  <ChevronRight className="w-5 h-5 text-neutral-500" />
                </button>

                <Link 
                  to={user ? "/dashboard" : "/login"} 
                  onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }} 
                  className="flex justify-between items-center py-4 border-b border-neutral-800/80 hover:text-[#FF5A25] transition-colors"
                >
                  <span>My Account</span>
                  <ChevronRight className="w-5 h-5 text-neutral-500" />
                </Link>

                <button 
                  onClick={() => setCurrentView('support')} 
                  className="flex justify-between items-center py-4 border-b border-neutral-800/80 hover:text-[#FF5A25] transition-colors w-full font-medium text-left cursor-pointer"
                >
                  <span>Support</span>
                  <ChevronRight className="w-5 h-5 text-neutral-500" />
                </button>

                <Link 
                  to="/about-us" 
                  onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }} 
                  className="flex justify-between items-center py-4 border-b border-neutral-800/80 hover:text-[#FF5A25] transition-colors"
                >
                  <span>About Us</span>
                </Link>

                <Link 
                  to="#" 
                  onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }} 
                  className="flex justify-between items-center py-4 border-b border-neutral-800/80 hover:text-[#FF5A25] transition-colors"
                >
                  <span>Blog</span>
                </Link>

                {user && (
                  <button 
                    onClick={() => { logout(); setMobileMenuOpen(false); setCurrentView('main'); }} 
                    className="flex justify-between items-center py-4 border-b border-neutral-800/80 hover:text-[#FF5A25] text-red-500 transition-colors w-full font-medium text-lg text-left cursor-pointer"
                  >
                    <span>Logout</span>
                  </button>
                )}
              </div>
            </>
          )}

          {currentView === 'terms_policies' && (
            <>
              {/* Header row: Back button, Title, Close button */}
              <div className="flex justify-between items-center mb-8 text-white">
                <button 
                  onClick={() => setCurrentView('main')} 
                  className="text-neutral-400 hover:text-white transition-colors cursor-pointer flex items-center justify-center w-8 h-8"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="font-bold text-sm">Terms & Policies</span>
                <button 
                  onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }} 
                  className="text-neutral-400 hover:text-white transition-colors cursor-pointer flex items-center justify-center w-8 h-8"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Sub-menu Links vertical list */}
              <div className="flex flex-col text-white text-lg font-medium">
                <Link 
                  to="/privacy-policy" 
                  onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }} 
                  className="py-4 border-b border-neutral-800/80 hover:text-[#FF5A25] transition-colors block text-left"
                >
                  Privacy policy
                </Link>
                <Link 
                  to="/terms-of-service" 
                  onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }} 
                  className="py-4 border-b border-neutral-800/80 hover:text-[#FF5A25] transition-colors block text-left"
                >
                  Terms of service
                </Link>
                <Link 
                  to="/refund-policy" 
                  onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }} 
                  className="py-4 border-b border-neutral-800/80 hover:text-[#FF5A25] transition-colors block text-left"
                >
                  Refund policy
                </Link>
                <Link 
                  to="/subscription-terms" 
                  onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }} 
                  className="py-4 border-b border-neutral-800/80 hover:text-[#FF5A25] transition-colors block text-left"
                >
                  Subscription Terms
                </Link>
                <Link 
                  to="/cookie-policy" 
                  onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }} 
                  className="py-4 border-b border-neutral-800/80 hover:text-[#FF5A25] transition-colors block text-left"
                >
                  Cookie policy
                </Link>
                <Link 
                  to="/review-policy" 
                  onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }} 
                  className="py-4 border-b border-neutral-800/80 hover:text-[#FF5A25] transition-colors block text-left"
                >
                  Review Policy
                </Link>
              </div>
            </>
          )}

          {currentView === 'support' && (
            <>
              {/* Header row: Back button, Title, Close button */}
              <div className="flex justify-between items-center mb-8 text-white">
                <button 
                  onClick={() => setCurrentView('main')} 
                  className="text-neutral-400 hover:text-white transition-colors cursor-pointer flex items-center justify-center w-8 h-8"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="font-bold text-sm">Support</span>
                <button 
                  onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }} 
                  className="text-neutral-400 hover:text-white transition-colors cursor-pointer flex items-center justify-center w-8 h-8"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Sub-menu Links vertical list */}
              <div className="flex flex-col text-white text-lg font-medium">
                <Link 
                  to="#" 
                  onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }} 
                  className="py-4 border-b border-neutral-800/80 hover:text-[#FF5A25] transition-colors block text-left"
                >
                  Cancel subscription
                </Link>
                <Link 
                  to="/help" 
                  onClick={() => { setMobileMenuOpen(false); setCurrentView('main'); }} 
                  className="py-4 border-b border-neutral-800/80 hover:text-[#FF5A25] transition-colors block text-left"
                >
                  Other questions
                </Link>
              </div>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

function Footer() {
  const [openSection, setOpenSection] = useState('support');
  const { t } = useLanguage();
  const location = useLocation();
  const isAboutUs = location.pathname === '/about-us';

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="bg-neutral-950 border-t border-neutral-900/60 py-16 px-6 text-center text-xs text-neutral-500">
      <div className="max-w-md mx-auto w-full">
        {/* App Store and Google Play Badges - hidden on About Us page */}
        {!isAboutUs && (
        <div className="flex gap-4 justify-center mb-10">
          <a href="https://apps.apple.com/us/app/madmuscles-workouts-diet/id1526814298" target="_blank" rel="noopener noreferrer" className="block hover:opacity-85 transition-opacity">
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-10 w-auto" />
          </a>
          <a href="https://play.google.com/store/apps/details?id=com.amomedia.madmuscles" target="_blank" rel="noopener noreferrer" className="block hover:opacity-85 transition-opacity">
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-10 w-auto" />
          </a>
        </div>
        )}

        {/* Accordion list */}
        <div className="space-y-1.5 mb-10">
          {/* Terms of Service */}
          <div className="bg-[#1c1c1f] text-left border border-neutral-800/20">
            <button 
              onClick={() => toggleSection('terms')}
              className="flex items-center gap-3 py-3.5 px-4 text-white font-bold text-sm w-full hover:bg-neutral-800/40 transition-colors"
            >
              {openSection === 'terms' ? (
                <ChevronDown className="w-4 h-4 text-neutral-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              )}
              <span>Terms of service</span>
            </button>
            {openSection === 'terms' && (
              <div className="px-4 pb-4 pt-1 text-[11px] text-neutral-400 leading-relaxed border-t border-neutral-800/10">
                These terms govern your use of MadMuscles. By signing up, you agree to our recurring subscription payments, billing methods, and general rules of training safety.
              </div>
            )}
          </div>

          {/* Privacy Policy */}
          <div className="bg-[#1c1c1f] text-left border border-neutral-800/20">
            <button 
              onClick={() => toggleSection('privacy')}
              className="flex items-center gap-3 py-3.5 px-4 text-white font-bold text-sm w-full hover:bg-neutral-800/40 transition-colors"
            >
              {openSection === 'privacy' ? (
                <ChevronDown className="w-4 h-4 text-neutral-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              )}
              <span>Privacy policy</span>
            </button>
            {openSection === 'privacy' && (
              <div className="px-4 pb-4 pt-1 text-[11px] text-neutral-400 leading-relaxed border-t border-neutral-800/10">
                We value your privacy. Your answers to the fitness quiz, personal weight, BMR details, and contact credentials are encrypted and processed securely.
              </div>
            )}
          </div>

          {/* Support */}
          <div className="bg-[#1c1c1f] text-left border border-neutral-800/20">
            <button 
              onClick={() => toggleSection('support')}
              className="flex items-center gap-3 py-3.5 px-4 text-white font-bold text-sm w-full hover:bg-neutral-800/40 transition-colors"
            >
              {openSection === 'support' ? (
                <ChevronDown className="w-4 h-4 text-neutral-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              )}
              <span>Support</span>
            </button>
            {openSection === 'support' && (
              <div className="px-4 pb-4 pt-1 text-[11px] text-neutral-400 leading-relaxed border-t border-neutral-800/10">
                For account cancellations, billing inquiries, or technical support, please contact our team at support@madmuscles.com. We respond within 24 hours.
              </div>
            )}
          </div>
        </div>

        {/* Company Details */}
        <div className="text-[10px] text-neutral-500 space-y-1 mt-8">
          <p className="font-medium text-neutral-400">AmoApps Limited, HE 450507, Nicosia, Cyprus</p>
          <p className="hover:text-white transition-colors">
            <a href="mailto:support@madmuscles.com">support@madmuscles.com</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <Router>
      <LanguageProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </LanguageProvider>
    </Router>
  );
}

function AppContent() {
  const location = useLocation();
  const hideFooter = location.pathname === '/help' || location.pathname === '/review-policy' || location.pathname === '/cookie-policy' || location.pathname === '/subscription-terms' || location.pathname === '/refund-policy' || location.pathname === '/terms-of-service' || location.pathname === '/privacy-policy' || location.pathname === '/admin';
  const hideHeader = location.pathname === '/admin';

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col justify-between">
      {!hideHeader && <Navbar />}
      
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/help" element={<Help />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/review-policy" element={<ReviewPolicy />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/subscription-terms" element={<SubscriptionTerms />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Routes>
      </div>

      {!hideFooter && <Footer />}
    </div>
  );
}
