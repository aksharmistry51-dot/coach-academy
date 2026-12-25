import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-tag">
              YOUR FUTURE STARTS HERE
            </span>

            <h1>
              Prepare Today.
              <span> Succeed Tomorrow.</span>
            </h1>

            <p>
              Get expert guidance, quality learning resources,
              and structured preparation to achieve your
              competitive exam goals.
            </p>

            <div className="hero-buttons">
              <Link to="/booking" className="hero-primary-btn">
                Enquire Now
              </Link>

              <Link to="/courses" className="hero-secondary-btn">
                Explore Courses
              </Link>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900"
              alt="Student studying"
            />
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="courses-section" id="courses">
        <div className="courses-container">

          <div className="section-heading">
            <span>OUR PROGRAMS</span>
            <h2>Explore Our Courses</h2>
            <p>
              Choose the right preparation program to move
              closer to your career goals.
            </p>
          </div>

          <div className="course-cards">

            <div className="course-card">
              <h3>UPSC Preparation</h3>
              <p>
                Structured preparation for Civil Services
                examinations with expert guidance.
              </p>
              <Link to="/booking">Enquire Now →</Link>
            </div>

            <div className="course-card">
              <h3>SSC Preparation</h3>
              <p>
                Prepare for SSC examinations with focused
                lessons and practice sessions.
              </p>
              <Link to="/booking">Enquire Now →</Link>
            </div>

            <div className="course-card">
              <h3>Banking Exams</h3>
              <p>
                Build your aptitude and reasoning skills
                for competitive banking examinations.
              </p>
              <Link to="/booking">Enquire Now →</Link>
            </div>

          </div>
        </div>
      </section>
      {/* Call To Action Section */}
<section className="cta-section" id="booking">
  <div className="cta-container">
    <h2>Ready to Start Your Preparation?</h2>

    <p>
      Take the first step towards your goals.
      Connect with our team and find the right course for you.
    </p>

    <Link to="/booking" className="cta-button">
      Book Your Enquiry
    </Link>
  </div>
</section>
    </main>
  );
}

export default Home;