"use client";

import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  const primary = "#8B0000"; // Mahroon Color

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We will reach out within 24 hours.");
    setFormData({ name: "", email: "", company: "", phone: "", message: "" });
  };

  return (
    <div className="min-vh-100 d-flex flex-column">

      {/* Hero Section */}
      <section className="py-5 text-center text-white" style={{ background: primary }}>
        <div className="container">
          <h1 className="display-5 fw-bold">Get in Touch</h1>
          <p className="lead mt-2">
            Let’s talk about how Squad Systems can help your business grow.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">

            {/* Form */}
            <div className="col-md-7">
              <div className="p-4 border rounded shadow-sm bg-white">
                <h2 className="fw-bold mb-4" style={{ color: primary }}>Send us a Message</h2>

                <form onSubmit={handleSubmit} className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input type="text" name="name" required value={formData.name}
                      onChange={handleChange} className="form-control" placeholder="Your name" />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input type="email" name="email" required value={formData.email}
                      onChange={handleChange} className="form-control" placeholder="email@example.com" />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Company</label>
                    <input type="text" name="company" value={formData.company}
                      onChange={handleChange} className="form-control" placeholder="Your company" />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Phone</label>
                    <input type="tel" name="phone" value={formData.phone}
                      onChange={handleChange} className="form-control" placeholder="Phone number" />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Message</label>
                    <textarea name="message" rows={5} required value={formData.message}
                      onChange={handleChange} className="form-control"
                      placeholder="Tell us about your project..."></textarea>
                  </div>

                  <div className="col-12">
                    <button
                      className="btn w-100 d-flex align-items-center justify-content-center gap-2"
                      style={{ background: primary, color: "#fff" }}
                    >
                      <Send size={18} /> Send Message
                    </button>
                  </div>

                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="col-md-5">
              <div className="p-4 border rounded shadow-sm bg-white mb-4">

                <h4 className="fw-bold mb-4" style={{ color: primary }}>Contact Information</h4>

                <div className="d-flex mb-3">
                  <Mail size={24} className="me-3" style={{ color: primary }} />
                  <div>
                    <strong>Email</strong>
                    <div className="text-muted">hello@squadsystems.com</div>
                  </div>
                </div>

                <div className="d-flex mb-3">
                  <Phone size={24} className="me-3" style={{ color: primary }} />
                  <div>
                    <strong>Phone</strong>
                    <div className="text-muted">+1 (555) 123-4567</div>
                  </div>
                </div>

                <div className="d-flex">
                  <MapPin size={24} className="me-3" style={{ color: primary }} />
                  <div>
                    <strong>Office</strong>
                    <div className="text-muted">123 Tech Boulevard, San Francisco, CA</div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/+919911700247?text=Hello%20I%20need%20more%20information"
                target="_blank"
                className="w-100 py-3 fw-bold btn"
                style={{ background: primary, color: "#fff" }}
              >
                Chat on WhatsApp
              </a>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
