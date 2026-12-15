import Nav from "../components/nav";
import Hero from "../components/hero";
import Experience from "../components/experience";
import Footer from "../components/footer";
import { Music, Skills, Travels } from "../components/sections";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Experience />
        <Skills />
        <Music />
        <Travels />
      </main>
      <Footer />
    </>
  );
}
