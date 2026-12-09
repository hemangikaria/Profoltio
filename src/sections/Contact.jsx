
import { useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

     const responseText = await response.text();

let result;

try {
  result = JSON.parse(responseText);
} catch {
  console.error("Server returned:", responseText);
  throw new Error("Server error. Please try again later.");
}

if (!response.ok) {
  throw new Error(result.message || "Unable to send your message.");
}

      if (!response.ok) {
        throw new Error(result.message || "Unable to send your message.");
      }

      setStatus({
        type: "success",
        message: "Your message has been sent successfully. Thank you for reaching out!",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-top">
        <p className="section-label">05 / LET'S CONNECT</p>

        <span className="contact-availability">
          OPEN TO OPPORTUNITIES
        </span>
      </div>

      <div className="contact-heading">
        <h2>
          Have an opportunity
          <br />
          in mind? <em>Let's talk.</em>
        </h2>

        <p>
          I'm open to graphic design opportunities, freelance projects
          and creative collaborations. Let's create something meaningful.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-details">
          <div className="contact-detail-item">
            <span className="contact-detail-label">EMAIL</span>
            <a href="mailto:hemangikaria37@gmail.com">
              hemangikaria37@gmail.com
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="contact-detail-item">
            <span className="contact-detail-label">FIND ME ONLINE</span>
            <a
              href="https://www.linkedin.com/in/hemangi-karia-645630406/"
              target="_blank"
              rel="noreferrer"
            >
              <i className="ri-linkedin-box-fill"></i>
              LinkedIn
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="contact-detail-item">
            <span className="contact-detail-label">LET'S CREATE</span>
            <p>
              Available for design opportunities, freelance assignments
              and creative conversations.
            </p>
          </div>

          <p className="contact-note">
            GOOD IDEAS BEGIN WITH A CONVERSATION.
          </p>
        </div>

        <div className="contact-form-container">
          <h3>Send me a message<span>.</span></h3>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-group">
              <label htmlFor="contact-name">YOUR NAME</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
                maxLength={100}
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-email">EMAIL ADDRESS</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
                maxLength={254}
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-subject">SUBJECT</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="What is this regarding?"
                value={formData.subject}
                onChange={handleChange}
                required
                maxLength={150}
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-message">MESSAGE</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me a little about your enquiry..."
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                maxLength={3000}
              />
            </div>

            <button
              type="submit"
              className="contact-submit"
              disabled={isSubmitting}
            >
              <span>
                {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
              </span>
              {!isSubmitting && <ArrowUpRight size={19} />}
            </button>

            {status.message && (
              <p
                className={`contact-status ${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </p>
            )}

            <p className="contact-privacy">
              Your information will only be used to respond to your enquiry.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
