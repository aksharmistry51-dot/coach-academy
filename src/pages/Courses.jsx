
import { Link } from "react-router-dom";
import "./Courses.css";

function Courses() {
  return (
    <main className="courses-page">
      <section className="courses-hero">
        <span>LEARN WITH CONFIDENCE</span>
        <h1>Explore Our Courses</h1>
        <p>
          Find the right preparation program and take
          the next step towards your career goals.
        </p>
      </section>

      <section className="courses-list">
        <div className="courses-list-container">

          <div className="program-card">
            <h2>UPSC Preparation</h2>
            <p>
              Build a strong foundation for Civil Services
              examinations with structured learning and
              expert guidance.
            </p>
            <Link to="/booking">Enquire Now →</Link>
          </div>

          <div className="program-card">
            <h2>SSC Preparation</h2>
            <p>
              Prepare for SSC examinations with focused
              lessons, regular practice and exam-oriented
              learning.
            </p>
            <Link to="/booking">Enquire Now →</Link>
          </div>

          <div className="program-card">
            <h2>Banking Exams</h2>
            <p>
              Improve your quantitative aptitude, reasoning
              and English skills for competitive banking
              examinations.
            </p>
            <Link to="/booking">Enquire Now →</Link>
          </div>

        </div>
      </section>

      <section className="courses-cta">
        <h2>Not Sure Which Course to Choose?</h2>
        <p>
          Talk to our team and find a program that matches
          your goals.
        </p>
        <Link to="/booking">Get Guidance</Link>
      </section>
    </main>
  );
}

export default Courses;
