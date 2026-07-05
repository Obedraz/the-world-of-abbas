import "./Page.css";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

function Contact() {

  const form = useRef(null);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    setLoading(true);
    setSubmitted(false);
    setError("");

    emailjs
      .sendForm(
        "service_ubdh11v",
        "template_p8llrd4",
        form.current,
        "cuUzwrGyQbM9X_od1"
      )
      .then(() => {

        setLoading(false);
        setSubmitted(true);

        form.current.reset();

      })
      .catch(() => {

        setLoading(false);

        setError("Something went wrong. Please try again.");

      });

  };

  return (

    <section className="page">

      <Container>

        <div className="page-header">

          <p className="section-tag">
            CONTACT
          </p>

          <h1>
            Let's Build
            <br />
            Something Memorable
          </h1>

          <p className="page-text">
            Whether you're looking for a ghostwriter,
            screenplay writer, YouTube scripts,
            or collaboration,
            I'd love to hear your idea.
          </p>

        </div>

        <div className="contact-options">

          <div className="contact-card">

            <h3>📖 Ghostwriting</h3>

            <p>
              Original novels, memoirs,
              fiction and storytelling.
            </p>

          </div>

          <div className="contact-card">

            <h3>🎬 Screenplays</h3>

            <p>
              Professional scripts for
              films and web series.
            </p>

          </div>

          <div className="contact-card">

            <h3>🎥 YouTube Scripts</h3>

            <p>
              Documentary and storytelling
              scripts.
            </p>

          </div>

        </div>

        <form

          ref={form}

          className="contact-form"

          onSubmit={handleSubmit}

        >

          <input
            type="text"
            name="from_name"
            placeholder="Full Name"
            required
          />

          <input
            type="email"
            name="reply_to"
            placeholder="Email Address"
            required
          />

          <select

            name="project"

            required

          >

            <option value="">
              Select Project
            </option>

            <option>
              Ghostwriting
            </option>

            <option>
              Novel Writing
            </option>

            <option>
              Screenplay
            </option>

            <option>
              YouTube Script
            </option>

            <option>
              Story Consultation
            </option>

            <option>
              Collaboration
            </option>

          </select>

          <input

            type="text"

            name="budget"

            placeholder="Estimated Budget (Optional)"

          />

          <textarea

            rows="8"

            name="message"

            placeholder="Tell me about your project..."

            required

          />

          <Button>

            {loading ? "Sending..." : "Send Inquiry"}

          </Button>

          {submitted && (

            <p className="success-message">

              ✅ Inquiry sent successfully!

            </p>

          )}

          {error && (

            <p className="error-message">

              {error}

            </p>

          )}

        </form>

      </Container>

    </section>

  );

}

export default Contact;