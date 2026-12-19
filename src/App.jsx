import { MotionConfig } from "framer-motion";
import { useState } from "react";
import About from "./Pages/About";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Hero from "./Pages/Hero";
import Projects from "./Pages/Projects";
import Contact from "./Pages/Contact";
import Experience from "./Pages/Experience";
import Services from "./Pages/Services";
import Pricing from "./Pages/Pricing";
import Process from "./Pages/Process";
import FAQ from "./Pages/FAQ";
import Toaster from "./components/ui/sonner";
import Credentials from "./Pages/Credentials";
import './App.css'


function App() {
  const [service, setService] = useState("");
  const [currency, setCurrency] = useState("NGN");
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background">
      <div className="relative z-10">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navbar />
        <MotionConfig reducedMotion="user">
          <main id="main-content" tabIndex={-1}>
            <Hero />
            <Services onEnquire={setService} />
            <Projects />
            <Pricing currency={currency} onCurrencyChange={setCurrency} onEnquire={setService} />
            <Process />
            <About />
            <Experience />
            <Credentials />
            <FAQ />
            <Contact service={service} onServiceChange={setService} currency={currency} />
          </main>
        </MotionConfig>
        <Footer />
        <Toaster />
      </div>
    </div>
  );
}

export default App;
