import { useState } from "react";

import { Link } from "react-router-dom";

import { Menu, X } from "lucide-react";

import "./Navbar.css";

const Navbar = () => {

  const [isOpen, setIsOpen] = useState(false);

  return (

    <nav className="navbar">

      <h1 className="logo">
        YogaFlow
      </h1>

      <ul className={isOpen ? "nav-links active" : "nav-links"}>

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
          <Link to="/trainers">
            Trainers
          </Link>
        </li>

        <li>
          <Link to="/pricing">
            Pricing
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

      <button
        className="menu-btn"
        onClick={() => setIsOpen(!isOpen)}
      >

        {
          isOpen
          ? <X size={28} />
          : <Menu size={28} />
        }

      </button>

    </nav>

  );

};

export default Navbar;