import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";

import "./ContactSection.css";

const ContactSection = () => {

  return (

    <section className="contact-section">

      {/* LEFT SIDE */}

      <div className="contact-left">

        <h1>
          Contact Us
        </h1>

        <p className="contact-desc">
          Start your yoga journey today and
          transform your mind and body with
          professional yoga classes.
        </p>

        <div className="contact-info">

          <div className="info-card">

            <Phone />

            <p>
              +91 9876543210
            </p>

          </div>

          <div className="info-card">

            <Mail />

            <p>
              yoga@gmail.com
            </p>

          </div>

          <div className="info-card">

            <MapPin />

            <p>
              Hyderabad, India
            </p>

          </div>

        </div>

        <div className="social-icons">

          <a href="/">
            <FaInstagram />
          </a>

          <a href="/">
            <FaFacebookF />
          </a>

          <a href="/">
            <FaYoutube />
          </a>

          <a href="/">
            <FaTwitter />
          </a>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="contact-right">

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="text"
            placeholder="Phone Number"
          />

          <textarea
            placeholder="Your Message"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>

  );

};

export default ContactSection;