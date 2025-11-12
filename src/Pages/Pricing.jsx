import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

export default function Pricing() {
  const primary = "#8B0000"; // Mahroon Color

  const packages = [
    {
      name: "Starter",
      price: "$5,000",
      period: "setup + $500/month",
      description: "Perfect for small businesses getting started",
      features: [
        "Platform setup and configuration",
        "Basic WhatsApp template setup",
        "Email support",
        "Up to 10,000 messages/month",
        "Basic analytics",
        "Monthly check-in calls",
      ],
      cta: "Get Started",
    },
    {
      name: "Professional",
      price: "$15,000",
      period: "setup + $1,500/month",
      description: "Most popular for growing enterprises",
      features: [
        "Everything in Starter, plus:",
        "CRM integration (Salesforce, HubSpot)",
        "Custom chatbot development (basic)",
        "Unlimited messages",
        "Advanced analytics & reporting",
        "Priority phone support",
        "Quarterly strategy reviews",
        "Template management",
      ],
      cta: "Start Professional",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact for pricing",
      description: "Fully customized solution for large organizations",
      features: [
        "Everything in Professional, plus:",
        "Custom ERP integration",
        "Advanced AI chatbot with ML",
        "Multiple channel integration",
        "24/7 dedicated support",
        "Custom API development",
        "White-label options",
        "SLA guarantees (99.9% uptime)",
      ],
      cta: "Request Quote",
    },
  ];

  return (
    <main className="d-flex flex-column min-vh-100">

      {/* Heading */}
      <section className="py-5 text-center" style={{ background: "#f7f7f7" }}>
        <div className="container">
          <h1 className="display-5 fw-bold mb-3" style={{ color: primary }}>
            Simple, Transparent Pricing
          </h1>
          <p className="lead text-muted">
            Choose the plan that fits your business — scale confidently with WhatsApp.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {packages.map((pkg, idx) => (
              <div key={idx} className="col-md-4">
                <div
                  className="card h-100 shadow-sm"
                  style={{
                    border: `2px solid ${pkg.highlighted ? primary : "#ccc"}`
                  }}
                >
                  {pkg.highlighted && (
                    <div
                      className="text-white text-center py-2 fw-semibold"
                      style={{ background: primary }}
                    >
                      Most Popular
                    </div>
                  )}
                  <div className="card-body">
                    <h3 className="fw-bold" style={{ color: primary }}>
                      {pkg.name}
                    </h3>
                    <p className="text-muted small">{pkg.description}</p>

                    <h2 className="fw-bold mt-3" style={{ color: primary }}>
                      {pkg.price}
                    </h2>
                    <p className="text-muted">{pkg.period}</p>

                    <button
                      className="btn w-100 mb-4 fw-semibold"
                      style={{
                        background: pkg.highlighted ? primary : "transparent",
                        border: `2px solid ${primary}`,
                        color: pkg.highlighted ? "#fff" : primary,
                      }}
                    >
                      {pkg.cta}
                    </button>

                    <ul className="list-unstyled">
                      {pkg.features.map((feature, fIdx) => (
                        <li key={fIdx} className="d-flex mb-2">
                          <CheckCircle size={18} style={{ color: primary }} className="me-2" />
                          <span className="small">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-5 text-center text-white"
        style={{ background: primary }}
      >
        <div className="container">
          <h2 className="fw-bold mb-3">Ready to Get Started?</h2>
          <p className="mb-4">Let’s discuss the best plan for your business.</p>

          <Link
            to="/contact"
            className="btn fw-semibold px-4 py-2"
            style={{ background: "#fff", color: primary }}
          >
            Request a Custom Quote
          </Link>
        </div>
      </section>

    </main>
  );
}
