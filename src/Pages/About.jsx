import { Link } from "react-router-dom";
import { FaGlobe, FaAward, FaUsers, FaBolt } from "react-icons/fa";

export default function About() {
  const primary = "#8B1C1C";   // CHANGE THE BRAND COLOR HERE
  const lightBg = "#F8F4F2";   // Light section background

  return (
    <main className="d-flex flex-column min-vh-100">

      {/* Hero Section */}
      <section className="py-5" style={{ backgroundColor: lightBg }}>
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-3" style={{ color: primary }}>
            About Squad Systems
          </h1>
          <p className="lead col-lg-8 mx-auto">
            Bridging the gap between cutting-edge technology and business transformation.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <h2 className="h3 fw-bold mb-3" style={{ color: primary }}>Who We Are</h2>
              <p>
                Squad Systems is a forward-thinking IT services company specializing in enterprise communication
                solutions. We partner with Redington Group to deliver world-class WhatsApp Business Platform
                implementations to medium and large enterprises.
              </p>
              <p>
                Our mission is simple: help businesses communicate better with their customers, improve engagement, and
                drive real business results through intelligent automation and integration.
              </p>
              <p>
                With deep expertise in IT integration, custom development, and enterprise solutions, we transform how
                companies engage with their customers.
              </p>
            </div>

            <div className="col-md-6">
              <div className="card shadow-sm p-4 h-100">
                <h3 className="h5 fw-bold mb-3" style={{ color: primary }}>Our Values</h3>
                <ul className="list-unstyled mb-0">
                  {[
                    { label: "Excellence", text: "We deliver quality in everything we do" },
                    { label: "Partnership", text: "Your success is our success" },
                    { label: "Innovation", text: "We embrace new technologies" },
                    { label: "Reliability", text: "You can count on us 24/7" },
                  ].map((value, idx) => (
                    <li key={idx} className="d-flex align-items-start mb-2">
                      <span
                        style={{
                          width: "10px",
                          height: "10px",
                          borderRadius: "50%",
                          backgroundColor: primary,
                          display: "inline-block",
                          marginRight: "10px",
                          marginTop: "6px"
                        }}
                      ></span>
                      <span>
                        <strong>{value.label}:</strong> {value.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Redington Partnership */}
      <section className="py-5" style={{ backgroundColor: lightBg }}>
        <div className="container">
          <h2 className="h3 fw-bold text-center mb-4" style={{ color: primary }}>
            The Redington Advantage
          </h2>
          <div className="row g-4 text-center">

            {[
              { icon: FaGlobe, title: "Global Reach", desc: "Worldwide presence with local support." },
              { icon: FaAward, title: "Meta Partnership", desc: "Direct partnership ensuring priority access." },
              { icon: FaBolt, title: "Proven Reliability", desc: "Enterprise-grade infrastructure and trust." },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div className="col-md-4" key={idx}>
                  <div className="card border-0 shadow-sm p-4 h-100">
                    <Icon size={40} style={{ color: primary }} className="mb-3" />
                    <h3 className="h5 fw-semibold mb-2" style={{ color: primary }}>{item.title}</h3>
                    <p className="mb-0">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 p-4 text-white rounded text-center" style={{ backgroundColor: primary }}>
            <p className="mb-0">
              <strong>Squad Systems is a trusted Redington WhatsApp Business Platform Partner</strong> —
              delivering secure, scalable enterprise communication solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5">
        <div className="container">
          <h2 className="h3 fw-bold text-center mb-4" style={{ color: primary }}>Why Businesses Choose Us</h2>
          <div className="row g-4">

            {[
              { icon: FaBolt, title: "Speed", desc: "Go live in 5 days using optimized workflows." },
              { icon: FaUsers, title: "Expertise", desc: "20+ years of combined enterprise IT experience." },
              { icon: FaAward, title: "Support", desc: "24/7 platform and automation support." },
              { icon: FaGlobe, title: "Integration", desc: "Deep CRM, ERP & E-commerce integration experience." },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="col-md-6 d-flex gap-3">
                  <Icon size={40} style={{ color: primary }} className="flex-shrink-0" />
                  <div>
                    <h3 className="h6 fw-semibold" style={{ color: primary }}>{item.title}</h3>
                    <p className="mb-0">{item.desc}</p>
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 text-white text-center" style={{ backgroundColor: primary }}>
        <div className="container">
          <h2 className="h3 fw-bold mb-3">Meet Our Team</h2>
          <p className="mb-4">We’re here to help your business grow — let’s talk.</p>
          <Link to="/contact" className="btn btn-light btn-lg" style={{ color: primary }}>
            Get in Touch
          </Link>
        </div>
      </section>

    </main>
  );
}
