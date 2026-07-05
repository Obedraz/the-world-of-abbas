import "./Stories.css";

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import stories from "../data/stories";
import Container from "../components/ui/Container";

const genres = [
  "All",
  "Psychological Mystery",
  "Psychological Fiction",
  "Emotional Drama"
];

function Stories() {

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");

  const filteredStories = useMemo(() => {

    return stories.filter((story) => {

      const matchesSearch =
        story.title.toLowerCase().includes(search.toLowerCase()) ||
        story.genre.toLowerCase().includes(search.toLowerCase());

      const matchesGenre =
        genre === "All" || story.genre === genre;

      return matchesSearch && matchesGenre;

    });

  }, [search, genre]);

  return (

    <section className="stories-page">

      <Container>

        <div className="stories-header">

          <p className="section-tag">
            LIBRARY
          </p>

          <h1>
            Explore Every Story
          </h1>

          <input
            className="story-search"
            placeholder="Search stories..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />

          <div className="genre-filter">

            {genres.map((item)=>(

              <button
                key={item}
                onClick={()=>setGenre(item)}
                className={
                  genre===item
                  ? "genre-active"
                  : ""
                }
              >
                {item}
              </button>

            ))}

          </div>

        </div>

        <div className="stories-grid">

          {filteredStories.map((story)=>(

            <Link
              key={story.id}
              to={`/stories/${story.slug}`}
              className="library-card"
            >

              <img
                src={story.image}
                alt={story.title}
              />

              <div className="library-content">

                <p>{story.genre}</p>

                <h3>{story.title}</h3>

                <span>{story.readTime}</span>

              </div>

            </Link>

          ))}

        </div>

      </Container>

    </section>

  );

}

export default Stories;