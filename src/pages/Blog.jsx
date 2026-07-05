import "./Page.css";

import Container from "../components/ui/Container";

const posts = [
  {
    id: 1,
    title: "How I Create Psychological Characters",
    date: "July 2026",
    excerpt:
      "Every unforgettable character begins with a hidden wound."
  },
  {
    id: 2,
    title: "Why Stories Stay With Us",
    date: "June 2026",
    excerpt:
      "The strongest stories don't end on the last page."
  },
  {
    id: 3,
    title: "Building The World of Abbas",
    date: "May 2026",
    excerpt:
      "The vision behind creating a home for unforgettable stories."
  }
];

function Blog() {

  return (

    <section className="page">

      <Container>

        <div className="page-header">

          <p className="section-tag">
            BLOG
          </p>

          <h1>
            The Journal
          </h1>

        </div>

        <div className="blog-grid">

          {posts.map((post)=>(

            <article
              key={post.id}
              className="blog-card"
            >

              <small>
                {post.date}
              </small>

              <h2>
                {post.title}
              </h2>

              <p>
                {post.excerpt}
              </p>

              <button>
                Read Article →
              </button>

            </article>

          ))}

        </div>

      </Container>

    </section>

  );

}

export default Blog;