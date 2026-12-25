import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo">
          Coach Academy
        </Link>

        <nav className="navbar-links">
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#booking" className="navbar-button">
          Enquire Now
        </a>

      </div>
    </header>
  );
}

export default Navbar;