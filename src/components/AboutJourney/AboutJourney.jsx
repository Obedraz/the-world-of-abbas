import "./AboutJourney.css";
import abbasImage from "../../assets/images/abbas.png";

function AboutJourney() {

  return (

    <section className="journey">

      <div className="journey-grid">

        <div className="journey-image">

          <img
  src={abbasImage}
  alt="Abbas"
/>

        </div>

        <div className="journey-content">

          <p className="section-tag">
            MY JOURNEY
          </p>

          <h2>
            The Story
            <br />
            Behind The Stories
          </h2>

          <p>
            My name is Abbas, and I believe stories have the power
            to stay with people long after the final page.
            Every character I create carries emotions,
            struggles and dreams inspired by life itself.
          </p>

          <p>
            I don't write merely to entertain.
            I write to make readers feel,
            question, imagine and remember.
            Whether it's psychological mysteries,
            emotional dramas or unforgettable characters,
            every story begins with one purpose—
            to leave something behind.
          </p>

          <blockquote>

            "Every story changes someone.
            Sometimes...
            it's the writer."

          </blockquote>

        </div>

      </div>

      <div className="timeline">

        <div className="timeline-item">

          <span>2024</span>

          <h4>
            Started Writing
          </h4>

        </div>

        <div className="timeline-item">

          <span>2025</span>

          <h4>
            Published My First Stories
          </h4>

        </div>

        <div className="timeline-item">

          <span>2026</span>

          <h4>
            Created The World of Abbas
          </h4>

        </div>

      </div>

    </section>

  );

}

export default AboutJourney;