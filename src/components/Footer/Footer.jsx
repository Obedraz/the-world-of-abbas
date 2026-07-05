import "./Footer.css";
import Container from "../ui/Container";
import { Link } from "react-router-dom";


function Footer() {
  return (
    <footer className="footer">

      <Container>

        <div className="footer-content">

          <h2 className="footer-title">
            
            The World of Abbas
          </h2>

          <p className="footer-tagline">
            Website Ends, Not the Story!!
          </p>

          <nav className="footer-links">

            <Link to="/stories">Stories</Link>

            <Link to="/about">About</Link>

            <Link to="/ghostwriting">Ghostwriting</Link>

            <Link to="/blog">Blog</Link>

            <Link to="/contact">Contact</Link>

          </nav>

          <div className="footer-divider"></div>

          <p className="footer-copy">
            © 2026 Abbas. All Rights Reserved.
          </p>

        </div>

      </Container>

    </footer>
  );
}

export default Footer;