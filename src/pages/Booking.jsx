import { useState } from "react";
import "./Booking.css";

function Booking() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    course: "",
    studyMode: "",
    name: "",
    email: "",
    phone: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitStatus, setSubmitStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleNext = () => {
    if (!formData.course || !formData.studyMode) {
      alert("Please select a course and study mode.");
      return;
    }

    setStep(2);
  };

  const handleBack = () => {
    setStep(1);
  };

  const handlePersonalDetailsNext = () => {
    if (!formData.name.trim()) {
      alert("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone.trim())) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    setStep(3);
  };

  const handleSubmit = async () => {
    if (isSubmitting || submitted) {
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage("");
    setSubmitStatus("");

    try {
      const response = await fetch("http://localhost:5000/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to submit enquiry");
      }

      setSubmitted(true);
      setSubmitStatus("success");
      setSubmitMessage(data.message);
    } catch (error) {
      setSubmitStatus("error");
      setSubmitMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="booking-page">
      <section className="booking-container">
        <div className="booking-heading">
          <span>START YOUR JOURNEY</span>
          <h1>Course Enquiry</h1>
          <p>Complete the form to connect with our team.</p>
        </div>

        <div className="booking-progress">
          <div
            className={step >= 1 ? "progress-step active" : "progress-step"}
          >
            <span>1</span>
            <p>Course Details</p>
          </div>

          <div className="progress-line"></div>

          <div
            className={step >= 2 ? "progress-step active" : "progress-step"}
          >
            <span>2</span>
            <p>Personal Details</p>
          </div>

          <div className="progress-line"></div>

          <div
            className={step >= 3 ? "progress-step active" : "progress-step"}
          >
            <span>3</span>
            <p>Review</p>
          </div>
        </div>

        <div className="booking-form">
          {step === 1 && (
            <div>
              <h2>Select Your Course</h2>

              <p className="form-description">
                Choose the program you are interested in.
              </p>

              <div className="form-group">
                <label htmlFor="course">Select Course</label>

                <select
                  id="course"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                >
                  <option value="">Choose a course</option>
                  <option value="UPSC Preparation">UPSC Preparation</option>
                  <option value="SSC Preparation">SSC Preparation</option>
                  <option value="Banking Exams">Banking Exams</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="studyMode">Preferred Study Mode</label>

                <select
                  id="studyMode"
                  name="studyMode"
                  value={formData.studyMode}
                  onChange={handleChange}
                >
                  <option value="">Choose study mode</option>
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>

              <button
                type="button"
                className="booking-next-btn"
                onClick={handleNext}
              >
                Continue
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2>Your Personal Details</h2>

              <p className="form-description">
                Enter your contact information.
              </p>

              <div className="form-group">
                <label htmlFor="name">Full Name</label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your 10-digit phone number"
                />
              </div>

              <div className="booking-form-buttons">
                <button
                  type="button"
                  className="booking-back-btn"
                  onClick={handleBack}
                >
                  Back
                </button>

                <button
                  type="button"
                  className="booking-next-btn"
                  onClick={handlePersonalDetailsNext}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2>Review Your Enquiry</h2>

              <p className="form-description">
                Please check your details before submitting.
              </p>

              <div className="review-details">
                <h3>Course Details</h3>
                <p>
                  <strong>Course:</strong> {formData.course}
                </p>
                <p>
                  <strong>Study Mode:</strong> {formData.studyMode}
                </p>

                <h3>Personal Details</h3>
                <p>
                  <strong>Name:</strong> {formData.name}
                </p>
                <p>
                  <strong>Email:</strong> {formData.email}
                </p>
                <p>
                  <strong>Phone:</strong> {formData.phone}
                </p>
              </div>

              <div className="booking-form-buttons">
                <button
                  type="button"
                  className="booking-back-btn"
                  onClick={() => setStep(2)}
                  disabled={isSubmitting}
                >
                  Back
                </button>

                <button
                  type="button"
                  className="booking-next-btn"
                  onClick={handleSubmit}
                  disabled={isSubmitting || submitted}
                >
                  {isSubmitting
                    ? "Submitting..."
                    : submitted
                      ? "Submitted"
                      : "Submit Enquiry"}
                </button>
              </div>

              {submitMessage && (
                <p
                  className={`submit-message ${submitStatus}`}
                  aria-live="polite"
                >
                  {submitMessage}
                </p>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Booking;