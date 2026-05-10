import Hero from "./components/Hero";
import Works from "./components/Works";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import BackToTop from "./components/BackToTop";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Works />
        <Testimonials />
        <Contact />
      </main>

      <footer className="footer" role="contentinfo">
        <div className="container">
          <p className="footer__copy">© 2026 Stas Ershov</p>
        </div>
      </footer>

      <BackToTop />
    </>
  );
}
