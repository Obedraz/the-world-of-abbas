import "./FeaturedStories.css";
import { motion } from "framer-motion";

import Container from "../ui/Container";
import StoryCard from "./StoryCard";
import stories from "../../data/stories";

function FeaturedStories() {

  return (

    <section className="featured">

      <Container>

        <div className="featured-header">

          <p className="section-tag">
            FEATURED STORIES
          </p>

          <h2 className="featured-title">
            Worlds Waiting
            <br />
            To Be Opened
          </h2>

        </div>

        <motion.div
          className="stories-slider"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
        >

          {stories.map((story) => (

            <StoryCard
              key={story.id}
              story={story}
            />

          ))}

        </motion.div>

      </Container>

    </section>

  );

}

export default FeaturedStories;