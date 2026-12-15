import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { GallerySection } from "./components/GallerySection";
import { CatalogSection } from "./components/CatalogSection";
import { ServicesSection } from "./components/ServicesSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";

export function App() {
  return (
    <div className="min-h-screen bg-[var(--bg-cemento)] text-[var(--texto-carbon)]">
      <Navbar />
      <main>
        <Hero />
        <GallerySection />
        <CatalogSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
