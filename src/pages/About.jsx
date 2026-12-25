
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <span>ABOUT COACH ACADEMY</span>
        <h1>Helping You Move Towards Your Goals</h1>
        <p>
          We believe that the right guidance, consistent
          preparation and quality learning can help students
          build a better future.
        </p>
      </section>

      <section className="about-content">
        <div className="about-container">
          <div className="about-text">
            <span>WHO WE ARE</span>
            <h2>Learning With Purpose</h2>
            <p>
              Coach Academy is focused on helping students
              prepare for competitive examinations through
              structured learning and dedicated guidance.
            </p>
            <p>
              Our aim is to make exam preparation more
              organised and accessible, so students can
              focus on improving their knowledge and skills.
            </p>
          </div>

          <div className="about-highlight">
            <h3>Our Mission</h3>
            <p>
              To support students with quality education,
              clear guidance and a learning environment
              that encourages continuous improvement.
            </p>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <h2>Start Your Learning Journey</h2>
        <p>Explore our programs and find the right path for your goals.</p>
        <Link to="/courses">Explore Courses</Link>
      </section>
    </main>
  );
}

export default About;
