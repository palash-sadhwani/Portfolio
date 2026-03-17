import BackgroundFx from "@/components/BackgroundFx";
import CustomCursor from "@/components/CustomCursor";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Journey from "@/components/sections/Journey";
import Projects from "@/components/sections/Projects";
import QuickResume from "@/components/sections/QuickResume";
import WhyHireMe from "@/components/sections/WhyHireMe";
import ScrollProgress from "@/components/ui/ScrollProgress";
import SmoothScroll from "@/components/ui/SmoothScroll";

export default function Home() {
  return (
    <div className="min-h-dvh">
      <div className="fixed inset-0 -z-20 bg-black" />
      <SmoothScroll>
        <App />
      </SmoothScroll>
    </div>
  );
}

function App() {
  return (
    <>
      <BackgroundFx />
      <CustomCursor />
      <Navbar />
      <ScrollProgress />

      <main className="pt-6">
        <Hero />
        <About />
        <Projects />
        <WhyHireMe />
        <QuickResume />
        <Journey />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
