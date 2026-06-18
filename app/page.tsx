import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import IntroLoader from "@/components/IntroLoader";
import Spotlight from "@/components/Spotlight";
import Stats from "@/components/Stats";
import Ending from "@/components/Ending";
import WhatsappFloat from "@/components/WhatsappFloat";
import Cursor from "@/components/Cursor";


export default function Home() {
  return (
    <main className="bg-black text-white">
      <IntroLoader />
      <Spotlight />
      <Navbar />
      <Hero />
      <Projects />
      <About />
      <Experience />
      <Stats />
      <Contact />
      <Ending />
      <Footer />
      <WhatsappFloat />
      <Cursor/>
    </main>
  );
}