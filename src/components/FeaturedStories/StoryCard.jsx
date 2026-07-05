import "./FeaturedStories.css";
import Button from "../ui/Button";
import { Link } from "react-router-dom";

function StoryCard({ story }) {
  return (
    <article className="story-card">

      <div className="story-image">

        <img
          src={story.image}
          alt={story.title}
        />

        <div className="story-overlay">

          <span className="story-badge">
            {story.genre}
          </span>

        </div>

      </div>

      <div className="story-body">

        <h3 className="story-title">
          {story.title}
        </h3>

        <p className="story-description">
          {story.description}
        </p>

        <div className="story-action">

  <Link to={`/stories/${story.slug}`}>
    <Button>
      Enter Story
    </Button>
  </Link>

</div>

      </div>

    </article>
  );
}

export default StoryCard;