import "./Hero.css";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero">

      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source
          src="/videos/hero-bg.mp4"
          type="video/mp4"
        />
      </video>

      <div className="hero-overlay"></div>

      <div className="hero-particles"></div>

      <Container>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >

          <motion.p
            className="hero-subtitle"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: .2 }}
          >
            STORIES THAT STAY WITH YOU
          </motion.p>

          <motion.h1
            className="hero-title"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: .4 }}
          >
            THE WORLD
          </motion.h1>

          <motion.div
            className="hero-divider"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .7 }}
          >
            <span></span>
            <p>OF</p>
            <span></span>
          </motion.div>

          <motion.h1
            className="hero-name"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: .9 }}
          >
            ABBAS
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            Every story is a doorway into another world.
            Discover psychological mysteries, emotional journeys
            and unforgettable characters that remain with you
            long after the final page.
          </motion.p>

          <motion.blockquote
            className="hero-quote"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            “Stories are not written.
            They are discovered.”
          </motion.blockquote>

          <motion.div
            className="hero-actions"
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.6 }}
          >
            <Button>
              Explore Stories
            </Button>
          </motion.div>

          <motion.div
            className="scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <span></span>
            <p>SCROLL</p>
          </motion.div>

        </motion.div>

      </Container>

    </section>
  );
}

export default Hero;