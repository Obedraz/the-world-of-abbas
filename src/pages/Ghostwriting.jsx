import "./Page.css";
import "./Ghostwriting.css";

import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import { Link } from "react-router-dom";
import { useRef } from "react";

function Ghostwriting() {
  const servicesRef = useRef(null);

const scrollToServices = () => {
  servicesRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};
return (
    <section className="ghost-page">

      <Container>

        <div className="ghost-hero">

          <p className="section-tag">
            GHOSTWRITING
          </p>

          <h1>
            Bring Your
            <br />
            Story To Life
          </h1>

          <p className="page-text">
            Whether you're dreaming of a novel, screenplay,
            documentary script or unforgettable characters,
            I help transform ideas into compelling stories that
            feel authentic, emotional and cinematic.
          </p>

          <Button onClick={scrollToServices}>
  Services
</Button>

        </div>

        <section
  className="ghost-section"
  ref={servicesRef}
>

          <h2>Services</h2>

          <div className="ghost-grid">

            <div className="ghost-card">
              <h3>Novel Writing</h3>
              <p>Complete fiction tailored to your vision.</p>
            </div>

            <div className="ghost-card">
              <h3>Screenplays</h3>
              <p>Professional screenplay writing for films and series.</p>
            </div>

            <div className="ghost-card">
              <h3>YouTube Scripts</h3>
              <p>Cinematic documentary and storytelling scripts.</p>
            </div>

            <div className="ghost-card">
              <h3>Character Development</h3>
              <p>Memorable protagonists, villains and emotional arcs.</p>
            </div>

            <div className="ghost-card">
              <h3>Story Consulting</h3>
              <p>Plot improvement, pacing and narrative structure.</p>
            </div>

            <div className="ghost-card">
              <h3>Short Stories</h3>
              <p>Original short fiction with lasting emotional impact.</p>
            </div>

          </div>

        </section>

        <section className="ghost-section">

          <h2>My Process</h2>

          <div className="process">

            <div className="step">
              <span>01</span>
              <h4>Discovery</h4>
            </div>

            <div className="step">
              <span>02</span>
              <h4>Planning</h4>
            </div>

            <div className="step">
              <span>03</span>
              <h4>Writing</h4>
            </div>

            <div className="step">
              <span>04</span>
              <h4>Revision</h4>
            </div>

            <div className="step">
              <span>05</span>
              <h4>Delivery</h4>
            </div>

          </div>

        </section>

        <section className="ghost-section">

          <h2>Why Work With Me?</h2>

          <ul className="why-list">

            <li>✓ Original storytelling</li>
            <li>✓ Cinematic writing style</li>
            <li>✓ Deep emotional characters</li>
            <li>✓ 100% confidentiality</li>
            <li>✓ Professional communication</li>
            <li>✓ Timely delivery</li>

          </ul>

        </section>

        <section className="ghost-section faq">

          <h2>Frequently Asked Questions</h2>

          <div className="faq-item">

            <h4>Who owns the work?</h4>

            <p>
              Once the project is completed and delivered,
              you own all rights to the final manuscript.
            </p>

          </div>

          <div className="faq-item">

            <h4>Can you match my writing style?</h4>

            <p>
              Yes. Every project is written to match your
              preferred tone and voice.
            </p>

          </div>

          <div className="faq-item">

            <h4>Do you sign NDAs?</h4>

            <p>
              Absolutely. Client confidentiality is a priority.
            </p>

          </div>

        </section>

        <section className="ghost-cta">

          <h2>
            Have a story only you can imagine?
          </h2>

          <p>
            Let's transform your ideas into something unforgettable.
          </p>

          <Link to="/contact">
  <Button>
    Start Your Project
  </Button>
</Link>

        </section>

      </Container>

    </section>
  );
}

export default Ghostwriting;