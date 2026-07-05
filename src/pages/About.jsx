import { useRef } from "react";

import "./Page.css";

import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import AboutJourney from "../components/AboutJourney/AboutJourney";


function About() {

  const journeyRef = useRef(null);

  const scrollToJourney = () => {
    journeyRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (

    <section className="page">
      

      <Container>

        <div className="page-header">

          <p className="section-tag">
            ABOUT
          </p>

          <h1>
            The Man Behind
            <br />
            The Stories
          </h1>

          <p className="page-text">
            I believe every unforgettable story begins with a simple
            question. Through psychological mysteries, emotional dramas,
            and immersive worlds, my goal is to create stories that stay
            with readers long after they finish the final page.
          </p>

          <Button onClick={scrollToJourney}>
            Read My Journey
          </Button>

        </div>

        <div ref={journeyRef}>
          <AboutJourney />
        </div>

      </Container>

    </section>

  );

}

export default About;