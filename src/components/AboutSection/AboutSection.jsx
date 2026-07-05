import "./AboutSection.css";
import Container from "../ui/Container";
import Button from "../ui/Button";

function AboutSection() {
  return (
    <section className="about-section">

      <Container>

        <div className="about-wrapper">

          <p className="section-tag">
            ABOUT ABBAS
          </p>

          <h2 className="about-title">
            Every Story Begins
            <br />
            With A Question.
          </h2>

          <p className="about-description">
            I don't write stories simply to entertain.
            I write stories that linger after the final page.
            Every character carries a hidden truth,
            every silence has meaning, and every ending
            invites another beginning.
          </p>

          <div className="about-action">

            <Button>
              Meet Abbas
            </Button>

          </div>

        </div>

      </Container>

    </section>
  );
}

export default AboutSection;