import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import Header from './components/Header';
import Footer from './components/Footer';
import FeaturedArticles from './components/FeaturedArticles';
import FeaturedTutorials from './components/FeaturedTutorials';
import NewsletterSignup from './components/NewsletterSignup';
import SignOutButton from './components/SignOutButton';
import NewPost from './pages/NewPost';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Enroll2FA from './components/Enroll2FA';
import LoginWithPhone from './pages/LoginWithPhone';
import PricingPage from './pages/PricingPage';
import PricingPlans from './pages/PricingPlans';
import Success from './pages/Success';
import Cancel from './pages/Cancel';
import SignOutPage from './pages/SignOutPage';
import LoginEnsure from './pages/LoginEnsure';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

const Layout = ({ children }) => {
  const location = useLocation();
  const hideHeader = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <>
      {!hideHeader && <Header />}
      {!hideHeader && (
        <img
          src="https://images.pexels.com/photos/1109541/pexels-photo-1109541.jpeg"
          alt="Banner"
          style={{ width: '100%' }}
        />
      )}
      {children}
      <Footer />
    </>
  );
};

function App() {
  const [theme, setTheme] = useState('light');
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, async user => {
      if (user) {
        const idTokenResult = await user.getIdTokenResult(true);
        setIsPremium(!!idTokenResult.claims.premium);
      } else {
        setIsPremium(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={
              <>
                {isPremium && <ThemeToggle theme={theme} setTheme={setTheme} />}
                <FeaturedArticles />
                <FeaturedTutorials />
                <NewsletterSignup />
                <SignOutButton />
              </>
            }
          />
          <Route path="/post" element={<NewPost />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signout" element={<SignOutButton />} />
          <Route path="/Enroll2FA" element={<Enroll2FA />} />
          <Route path="/LoginWithPhone" element={<LoginWithPhone />} />
          <Route path="/Pricing" element={<PricingPage />} />
          <Route path="/success" element={<Success />} />
          <Route path="/cancel" element={<Cancel />} />
          <Route path="/Premium" element={<PricingPlans />} />
          <Route path="/signoutpage" element={<SignOutPage />} />
          <Route path="/LoginEnsure" element={<LoginEnsure />} />
          <Route path="/ThemeToggle" element={
            isPremium ? <ThemeToggle theme={theme} setTheme={setTheme} /> : <p>Upgrade to Premium to change theme.</p >
          } />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;