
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
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <Link to="/booking" className="navbar-button">
          Enquire Now
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
