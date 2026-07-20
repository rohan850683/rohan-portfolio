import { useState } from "react";
import Loader from "../components/layout/Loader";
import CustomCursor from "../components/layout/CustomCursor";
import AmbientBackground from "../components/ui/AmbientBackground";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import WhatsAppButton from "../components/layout/WhatsAppButton";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Education from "../components/sections/Education";
import Certifications from "../components/sections/Certifications";
import Experience from "../components/sections/Experience";
import Services from "../components/sections/Services";
import Contact from "../components/sections/Contact";
import { usePortfolioAnimations } from "../hooks/usePortfolioAnimations";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const { settings, active } = usePortfolioAnimations();

  return (
    <div data-animations-enabled={active ? "true" : "false"}>
      {active && settings.pageLoader && loading && <Loader onDone={() => setLoading(false)} />}
      {active && settings.customCursor && <CustomCursor />}
      <AmbientBackground animated={active && settings.ambientMotion} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Experience />
        <Services />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Home;
