import Experience from "../components/experience";
import Footer from "../components/footer";
import Hero from "../components/hero";
import Nav from "../components/nav";
import { About, Music, Travel, Work } from "../components/sections";
import SkipLink from "../components/skip-link";

export default function Home() {
  return (
    <>
      <SkipLink />
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <About />
        <Music />
        <Travel />
      </main>
      <Footer />
    </>
  );
}
