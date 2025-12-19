import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// Global Styles
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/global.css';
import './styles/responsive-components.css';
import './styles/layout.css';

// Components
import Navbar from './components/navbar';
import HeroSection from './components/HeroSection';
import VisionSection from './components/VisionSection';
import WhyUsSection from './components/WhyUsSection';
import ServicesSection from './components/ServicesSection';
import StatsSection from './components/StatsSection';
import PortfolioSection from './components/PortfolioSection';
import HowItWorksSection from './components/HowItWorksSection';
import WhyChooseWehouseSection from './components/WhyChooseWehouseSection';
import EMonitoringSection from './components/EMonitoringSection';
import Footer from './components/Footer';
import AboutPage from './pages/AboutPage';

// Context Providers
import { ResponsiveProvider } from './contexts/ResponsiveContext';

function App() {
  return (
    <ResponsiveProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={
                <>
                  <HeroSection />
                  <VisionSection />
                  <WhyUsSection />
                  <ServicesSection />
                  <StatsSection />
                  <PortfolioSection />
                  <HowItWorksSection />
                  <WhyChooseWehouseSection />
                  <EMonitoringSection />
                </>
              } />
              <Route path="/about" element={<AboutPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ResponsiveProvider>
  );
}

export default App;
