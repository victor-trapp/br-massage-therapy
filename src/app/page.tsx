import { About } from "@/components/About";
import { FindUs } from "@/components/FindUs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MobileCta } from "@/components/MobileCta";
import { Reviews } from "@/components/Reviews";
import { StructuredData } from "@/components/StructuredData";
import { Studio } from "@/components/Studio";
import { Treatments } from "@/components/Treatments";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 bg-ivory px-4 py-3 text-forest focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to main content
      </a>
      <StructuredData />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Treatments />
        <About />
        <Studio />
        <Reviews />
        <FindUs />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
