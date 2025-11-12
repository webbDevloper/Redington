"use client";
import { useState } from "react";
import logo from "../assets/logo.jpg";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/platform", label: "Platform" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="navbar navbar-expand-lg sticky-top bg-white shadow-sm py-2">
      <div className="container-fluid px-4 px-lg-5 d-flex align-items-center justify-content-between">
        
        {/* Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
          <img src={logo} alt="Squad Systems" style={{ height: "40px" }} />
        </Link>

        {/* Toggler */}
        <button
          className="navbar-toggler border-0"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <FaTimes size={24} className="text-maroon" />
          ) : (
            <FaBars size={24} className="text-maroon" />
          )}
        </button>

        {/* Menu */}
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            {navLinks.map((link) => (
              <li key={link.href} className="nav-item">
                <Link
                  to={link.href}
                  className="nav-link text-gray fw-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}

            <li className="nav-item">
              <a
                href="https://wa.me/+919911700247?text=Hello%20Squad%20Systems"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-maroon btn-sm ms-lg-3"
              >
                WhatsApp Demo
              </a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}
