import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: ["Platform", "Services", "Pricing"],
    Company: ["About", "Case Studies", "Contact"],
    Resources: ["WhatsApp Documentation", "Integration Guide", "Blog"],
    // Legal: ["Privacy", "Terms", "Security"],
  };

  const socialLinks = [
    { icon: FaFacebook, href: "#", label: "Facebook" },
    { icon: FaTwitter, href: "#", label: "Twitter" },
    { icon: FaLinkedin, href: "#", label: "LinkedIn" },
    { icon: FaGithub, href: "#", label: "GitHub" },
  ];

  return (
    <footer className="w-100" style={{ backgroundColor: "#2C2C2C" }}>
      <div className="container-fluid py-5">

        {/* Top Footer */}
        <div className="row g-4 mb-4 text-center text-sm-start">

          {/* Brand */}
          <div className="col-12 col-sm-6 col-lg-3">
            <Link to="/" className="d-inline-flex align-items-center gap-2 mb-3 text-decoration-none">
              <div
                className="bg-danger text-white rounded d-flex align-items-center justify-content-center"
                style={{ width: "36px", height: "36px" }}
              >
                <span className="fw-bold">S</span>
              </div>
              <span className="fw-bold fs-5 text-white">Squad Systems</span>
            </Link>

            <p className="small" style={{ color: "#D6D6D6" }}>
              Your trusted partner for WhatsApp Business Platform integration and custom communication solutions.
            </p>
          </div>

          {/* Footer Navigation */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="col-6 col-sm-6 col-lg-3">
              <h6 className="fw-bold text-white mb-3">{title}</h6>
              <ul className="list-unstyled">
                {links.map((link) => (
                  <li key={link} className="mb-2">
                    <Link to="#" className="small text-decoration-none" style={{ color: "#D6D6D6" }}>
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <hr className="my-4" style={{ borderColor: "#555" }} />

        {/* Bottom Footer */}
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-center gap-3">

          <p className="small mb-0 text-center text-lg-start" style={{ color: "#CFCFCF" }}>
            © {currentYear} Squad Systems. All rights reserved. Powered by Redington Group & Meta.
          </p>

          {/* Social Icons */}
          <div className="d-flex gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="d-flex align-items-center justify-content-center rounded-circle"
                style={{
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#3A3A3A",
                }}
              >
                <Icon size={18} style={{ color: "#FFFFFF" }} />
              </a>
            ))}
          </div>

        </div>

      </div>
    </footer>
  );
}
