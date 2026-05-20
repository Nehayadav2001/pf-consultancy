import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import StatsBanner from "@/components/StatsBanner";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import { CTABar, Footer } from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  title: "PF Consultant - Expert EPFO & PF Consultancy Services",
  description:
    "Trusted EPFO & PF consultancy. PF registration, UAN activation, PF withdrawal, pension services, KYC update & compliance. 5000+ happy clients.",
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <StatsBanner />
      <About />
      <Testimonials />
      <CTABar />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
