import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Container from "../ui/Container";
import "./Navbar.css";
import logo from "../../assets/images/logo.png";

function Navbar() {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>

      <Container>

        <div className="navbar-content">

          <div className="navbar-brand">

  <img
    src={logo}
    alt="Abbas Logo"
    className="navbar-logo"
  />

  <span>
    ABBAS WRITES PRESENTS
  </span>

</div>

          <nav className="navbar-links">


            <Link to="/">Home</Link>

            <Link to="/stories">Stories</Link>

            <Link to="/about">About</Link>

            <Link to="/ghostwriting">Ghostwriting</Link>

            <Link to="/blog">Blog</Link>

            <Link to="/contact">Contact</Link>

          </nav>

        </div>

      </Container>

    </header>

  );

}

export default Navbar;