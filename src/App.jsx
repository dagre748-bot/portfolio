import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import ReelsShowcase from './components/ReelsShowcase'
import Services from './components/Services'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorGlow from './components/ui/CursorGlow'
import AdminDashboard from './components/AdminDashboard'
import { PortfolioProvider } from './context/PortfolioContext'
import WorkPage from './components/WorkPage'
import AboutPage from './components/AboutPage'
import ServicesPage from './components/ServicesPage'
import ExperiencePage from './components/ExperiencePage'
import ContactPage from './components/ContactPage'

const getPage = () => {
  const hash = window.location.hash;
  if (hash === '#/admin' || hash === '#admin') return 'admin';
  if (hash === '#/work' || hash === '#work') return 'work';
  if (hash === '#/about' || hash === '#about') return 'about';
  if (hash === '#/services' || hash === '#services') return 'services';
  if (hash === '#/experience' || hash === '#experience') return 'experience';
  if (hash === '#/contact' || hash === '#contact') return 'contact';
  return 'home';
};

function AppContent() {
  const [page, setPage] = useState(getPage);

  useEffect(() => {
    const handleHashChange = () => {
      setPage(getPage());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (page === 'admin') {
    return (
      <div className="min-h-screen bg-background text-foreground font-sans">
        <CursorGlow />
        <AdminDashboard />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col justify-between">
      <CursorGlow />
      <Navbar />
      <main className="relative z-10 flex-grow">
        {page === 'home' && (
          <>
            <Hero />
            <About />
            <ReelsShowcase />
            <Services />
            <Experience />
            <Contact />
          </>
        )}
        {page === 'about' && <AboutPage />}
        {page === 'work' && <WorkPage />}
        {page === 'services' && <ServicesPage />}
        {page === 'experience' && <ExperiencePage />}
        {page === 'contact' && <ContactPage />}
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <PortfolioProvider>
      <AppContent />
    </PortfolioProvider>
  )
}

export default App
