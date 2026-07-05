import Hero from "../components/Hero/Hero";
import FeaturedStories from "../components/FeaturedStories/FeaturedStories";
import AboutSection from "../components/AboutSection/AboutSection";
import GhostwritingSection from "../components/GhostwritingSection/GhostwritingSection";
import Footer from "../components/Footer/Footer";
import SEO from "../components/SEO";

function Home() {
  return (
    <main>

      <Hero />

      <FeaturedStories />

      <AboutSection />

      <GhostwritingSection />

      <Footer />

    </main>
    
  );
  <SEO

title="The World of Abbas"

description="Official storytelling website of Abbas."

/>
}

export default Home;