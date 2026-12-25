
import { Link } from "react-router-dom";
import "./Contact.css";

function Contact() {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <span>GET IN TOUCH</span>
        <h1>Contact Coach Academy</h1>
        <p>
          Have questions about our courses? We're here
          to help you find the right preparation program.
        </p>
      </section>

      <section className="contact-content">
        <div className="contact-container">

          <div className="contact-info">
            <h2>Let's Talk</h2>
            <p>
              Reach out to our team for course information
              and guidance about your learning journey.
            </p>

            <div className="contact-detail">
              <h3>Email</h3>
              <p>info@coachacademy.com</p>
            </div>

            <div className="contact-detail">
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>

            <div className="contact-detail">
              <h3>Working Hours</h3>
              <p>Monday – Saturday, 9:00 AM – 6:00 PM</p>
            </div>
          </div>

          <div className="contact-message">
            <h2>Need Course Guidance?</h2>
            <p>
              Submit an enquiry and our team can help
              you understand the available programs.
            </p>
            <Link to="/booking">Enquire Now</Link>
          </div>

        </div>
      </section>
    </main>
  );
}

export default Contact;
