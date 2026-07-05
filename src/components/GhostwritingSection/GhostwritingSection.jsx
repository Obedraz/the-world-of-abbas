import "./GhostwritingSection.css";

import Container from "../ui/Container";
import Button from "../ui/Button";

function GhostwritingSection() {
  return (
    <section className="ghostwriting-section">

      <Container>

        <div className="ghost-header">

          <p className="section-tag">
            GHOSTWRITING
          </p>

          <h2>
            Let's Create
            <br />
            Something Unforgettable
          </h2>

          <p className="ghost-description">
            Every unforgettable story begins with an idea.
            Whether you're dreaming of a novel, screenplay,
            YouTube documentary, or short story, I can help
            transform your vision into a compelling narrative.
          </p>

        </div>

        <div className="services">

          <div className="service-card">

            <h3>Novel Writing</h3>

            <p>
              Complete fiction crafted around your ideas,
              characters and vision.
            </p>

          </div>

          <div className="service-card">

            <h3>Screenplays</h3>

            <p>
              Professional scripts for films,
              web series and cinematic storytelling.
            </p>

          </div>

          <div className="service-card">

            <h3>YouTube Scripts</h3>

            <p>
              Documentary and storytelling scripts
              designed to captivate audiences.
            </p>

          </div>

        </div>

        <Button>
          Write your Stories with ME!
        </Button>

      </Container>

    </section>
  );
}

export default GhostwritingSection;