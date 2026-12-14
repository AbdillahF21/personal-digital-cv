import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutTopology from './components/AboutTopology';
import PortfolioTabs from './components/PortfolioTabs';
import ContactConsole from './components/ContactConsole';
import AmbientNetwork from './components/AmbientNetwork';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app-shell grid-on">
      <AmbientNetwork />
      <Navbar />
      <main>
        <HeroSection />
        <AboutTopology />
        <PortfolioTabs />
        <ContactConsole />
      </main>
      <Footer />
    </div>
  );
}