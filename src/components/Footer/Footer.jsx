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

import { Link } from "react-router-dom";

import "./Footer.css";

const Footer = () => {
  return (

    <footer className="footer">

      <div className="footer-top">

        <div className="footer-logo-section">

          <h1>
            YogaFlow
          </h1>

          <p>
            Modern yoga studio helping people improve
            physical and mental wellness through
            professional yoga classes.
          </p>

         <div className="footer-socials">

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

        <div className="footer-links">

          <h2>
            Quick Links
          </h2>

          <ul>

            <li>
              <Link to="/">
                Home
              </Link>
            </li>

            <li>
              <Link to="/about">
                About
              </Link>
            </li>

            <li>
              <Link to="/services">
                Services
              </Link>
            </li>

            <li>
              <Link to="/pricing">
                Pricing
              </Link>
            </li>

          </ul>

        </div>

        <div className="footer-links">

          <h2>
            Other Pages
          </h2>

          <ul>

            <li>
              <Link to="/trainers">
                Trainers
              </Link>
            </li>

            <li>
              <Link to="/gallery">
                Gallery
              </Link>
            </li>

            <li>
              <Link to="/faq">
                FAQ
              </Link>
            </li>

            <li>
              <Link to="/contact">
                Contact
              </Link>
            </li>

          </ul>

        </div>

        <div className="footer-contact">

          <h2>
            Contact Info
          </h2>

          <div className="footer-contact-item">

            <Phone size={18} />

            <p>
              +91 9876543210
            </p>

          </div>

          <div className="footer-contact-item">

            <Mail size={18} />

            <p>
              yogaflow@gmail.com
            </p>

          </div>

          <div className="footer-contact-item">

            <MapPin size={18} />

            <p>
              Hyderabad, India
            </p>

          </div>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 YogaFlow. All Rights Reserved.
        </p>

      </div>

    </footer>

  );
};

export default Footer;