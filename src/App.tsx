import { ScrollProgress } from "./components/ui";
import { BackToTop, CursorRing, Loader, Marquee, Stats } from "./components/Extras";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import { About, Skills, Experience, Projects, Education } from "./components/Main";
import { Certifications, Contact } from "./components/Sections";

export default function App() {
  return (
    <>
      <Loader />
      <CursorRing />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero /><Marquee /><Stats /><About /><Skills /><Experience /><Projects /><Education /><Certifications /><Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
