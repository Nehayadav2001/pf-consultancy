import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import StatsBanner from "@/components/StatsBanner";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import { CTABar, Footer } from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  title: "Anjana PF ESI Consultant - Expert EPFO & PF Consultancy Services",
  description:
    "Trusted EPFO & PF consultancy. PF registration, UAN activation, PF withdrawal, pension services, KYC update & compliance. 5000+ happy clients.",
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <div id="home">
        <Hero />
      </div>

      <div id="services">
        <Services />
      </div>

      <StatsBanner />

      <div id="why-us">
        <About />
      </div>

      <div id="testimonials">
        <Testimonials />
      </div>

      <div id="contact">
        <CTABar />
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
