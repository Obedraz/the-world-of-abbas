import "./Story.css";

import { useState } from "react";
import { useParams } from "react-router-dom";

import stories from "../data/stories";

import Container from "../components/ui/Container";
import ReaderControls from "../components/ReaderControls/ReaderControls";
import ReadingProgress from "../components/ReadingProgress/ReadingProgress";
import useReadingProgress from "../hooks/useReadingProgress";

function Story() {

  const { slug } = useParams();

  useReadingProgress(slug);

  const story = stories.find(
    (item) => item.slug === slug
  );

  const [fontSize, setFontSize] = useState(1.45);
  const [paperMode, setPaperMode] = useState(true);

  const increaseFont = () => {
    setFontSize((prev) => Math.min(prev + 0.1, 2));
  };

  const decreaseFont = () => {
    setFontSize((prev) => Math.max(prev - 0.1, 1));
  };

  const toggleTheme = () => {
    setPaperMode((prev) => !prev);
  };

  if (!story) {
    return (
      <Container>
        <div style={{ padding: "180px 0", textAlign: "center" }}>
          <h1>Story Not Found</h1>
        </div>
      </Container>
    );
  }

  return (
    <section className="story-page">

      <ReadingProgress />

      <Container>

        <div className="story-hero">

          <img
            className="story-cover"
            src={story.image}
            alt={story.title}
          />

          <div className="story-meta">

            <p className="story-genre">
              {story.genre}
            </p>

            <h1 className="story-title">
              {story.title}
            </h1>

            <div className="story-info">

              <span>{story.year}</span>

              <span>{story.readTime}</span>

              <span>{story.words} Words</span>

              <span>{story.chapters} Chapters</span>

              <span>{story.status}</span>

            </div>

            <p className="story-description">
              {story.description}
            </p>

          </div>

        </div>

        <ReaderControls
          increaseFont={increaseFont}
          decreaseFont={decreaseFont}
          toggleTheme={toggleTheme}
        />

        <div className={`reader ${paperMode ? "" : "reader-dark"}`}>

          <div className="reader-bookmark">
            Chapter One
          </div>

          <article
            className="reader-content"
            style={{ fontSize: `${fontSize}rem` }}
          >
            {story.content}
          </article>

        </div>

        <div className="story-navigation">

          <button>
            ← Previous Story
          </button>

          <button>
            Next Story →
          </button>

        </div>

      </Container>

    </section>
  );
}

export default Story;