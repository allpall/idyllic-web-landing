import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import BookingSystem from "@/components/BookingSystem";
import Benefits from "@/components/Benefits";
import ROI from "@/components/ROI";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <Gallery />
      <Testimonials />
      <BookingSystem />
      <Benefits />
      <ROI />
      <Footer />
    </main>
  );
}