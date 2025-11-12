"use client";

import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import { Wrench, Headphones, Code, Zap } from "lucide-react";

export default function Services() {
  // 🎨 CHANGE COLORS HERE
  const primary = "#8B1C1C";     // Main Theme Color (was Bootstrap primary)
  const secondary = "#F4EDE7";   // Light background / section color

  const services = [
    {
      icon: Wrench,
      title: "Implementation & Integration",
      description: "Discovery → Setup → CRM/ERP Integration → Custom Development",
      highlights: [
        "End-to-end platform setup and configuration",
        "Seamless CRM (Salesforce, HubSpot) integration",
        "ERP systems (SAP, Oracle, NetSuite)",
        "E-commerce integration (Shopify, WooCommerce)",
        "Custom API workflow development",
      ],
    },
    {
      icon: Code,
      title: "Custom Chatbot & AI Development",
      description: "Intelligent automation tailored to your business",
      highlights: [
        "AI-powered chatbots (NLP)",
        "Custom conversation flows",
        "Smart FAQ automation",
        "Sentiment analysis models",
        "Interactive UI message templates",
      ],
    },
    {
      icon: Headphones,
      title: "Managed Services & Support",
      description: "Ongoing optimization and 24/7 technical support",
      highlights: [
        "24/7 monitoring & support",
        "Regular maintenance & updates",
        "Template & campaign optimization",
        "Performance analytics",
        "Security & compliance audits",
      ],
    },
    {
      icon: Zap,
      title: "Training & Optimization",
      description: "Maximize your platform investment",
      highlights: [
        "Team training sessions",
        "Strategy & best practices guidance",
        "Campaign performance reviews",
        "Process improvement",
        "Quarterly business reviews",
      ],
    },
  ];

  return (
    <div className="min-vh-100 d-flex flex-column" style={{ backgroundColor: secondary }}>

      {/* Hero Section */}
      <section className="py-5 text-center text-white" style={{ backgroundColor: primary }}>
        <div className="container">
          <h1 className="display-5 fw-bold">Our Services</h1>
          <p className="lead mt-2">
            End-to-end WhatsApp Business Platform implementation and automation solutions.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row text-center g-4">
            {[
              { value: "5", label: "Days to Go Live", note: "Fast deployment" },
              { value: "24/7", label: "Technical Support", note: "Always available" },
              { value: "∞", label: "Custom Solutions", note: "Built for your needs" },
            ].map((stat, i) => (
              <div className="col-md-4" key={i}>
                <div className="display-4 fw-bold" style={{ color: primary }}>{stat.value}</div>
                <p className="fw-semibold mb-0">{stat.label}</p>
                <small className="text-muted">{stat.note}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold mb-4" style={{ color: primary }}>What We Deliver</h2>
          <div className="row g-4">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="col-md-6">
                  <div className="p-4 border rounded bg-white shadow-sm h-100">
                    <Icon size={42} style={{ color: primary }} className="mb-3" />
                    <h4 className="fw-bold" style={{ color: primary }}>{service.title}</h4>
                    <p className="text-muted">{service.description}</p>
                    <ul className="mt-3">
                      {service.highlights.map((h, i) => (
                        <li key={i} className="mb-1">{h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Implementation Process */}
      <section className="py-5 bg-white">
        <div className="container">
          <h2 className="fw-bold mb-4" style={{ color: primary }}>Our Implementation Process</h2>
          <div className="row gy-3">
            {[
              "Discovery → Understand your business",
              "Strategy → Define automation roadmap",
              "Setup → Configure WhatsApp platform",
              "Integration → Connect CRM / ERP systems",
              "Development → Bot & workflow creation",
              "Testing → Ensure smooth experience",
              "Training → Enable your team",
              "Launch → Go live with monitoring",
            ].map((step, i) => (
              <div key={i} className="d-flex align-items-start gap-3">
                <span className="badge px-3 py-2 text-white" style={{ backgroundColor: primary }}>
                  {i + 1}
                </span>
                <p className="mb-0">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 text-center text-white" style={{ backgroundColor: primary }}>
        <div className="container">
          <h2 className="fw-bold mb-3">Ready to Get Started?</h2>
          <p className="mb-4">Let our experts help you automate and scale communication.</p>
          <Link to="/contact" className="btn btn-light fw-semibold px-4 py-2" style={{ color: primary }}>
            Start Your Journey
          </Link>
        </div>
      </section>

    </div>
  );
}
