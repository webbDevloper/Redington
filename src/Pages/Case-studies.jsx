import { Link } from "react-router-dom";
import { TrendingUp, Users, Zap } from "lucide-react";

export default function CaseStudies() {
  const maroon = "#800000";
  const gray = "#6c757d";

  const caseStudies = [
    {
      industry: "E-commerce",
      company: "Fashion Retail Co.",
      challenge: "Abandoned cart rate of 75%, poor customer support response time",
      solution: "WhatsApp Business Platform with automated cart recovery and support chatbot",
      results: [
        { metric: "Cart Recovery", value: "+35%", change: "Abandoned carts recovered" },
        { metric: "Response Time", value: "-60%", change: "Faster customer support" },
        { metric: "Sales Increase", value: "+$2.5M", change: "Additional annual revenue" },
      ],
    },
    {
      industry: "Finance",
      company: "Banking Services Ltd.",
      challenge: "Customer queries scattered across channels, manual response process",
      solution: "Centralized WhatsApp channel with AI-powered FAQ automation",
      results: [
        { metric: "Query Resolution", value: "+80%", change: "Automated responses" },
        { metric: "Cost Reduction", value: "-45%", change: "Operational savings" },
        { metric: "Satisfaction", value: "+92%", change: "Customer satisfaction score" },
      ],
    },
    {
      industry: "Healthcare",
      company: "Medical Services Network",
      challenge: "Appointment no-shows at 25%, limited patient communication",
      solution: "WhatsApp reminders and prescription updates with integration to patient database",
      results: [
        { metric: "No-shows", value: "-70%", change: "Improved attendance" },
        { metric: "Patient Engagement", value: "+55%", change: "Increased interaction" },
        { metric: "Efficiency", value: "+40%", change: "Staff productivity gain" },
      ],
    },
  ];

  return (
    <main className="d-flex flex-column min-vh-100" style={{ backgroundColor: "#ffffff" }}>

      {/* Hero */}
      <section className="py-5 text-white text-center" style={{ backgroundColor: maroon }}>
        <div className="container">
          <h1 className="display-5 fw-bold mb-3">Case Studies & Success Stories</h1>
          <p className="lead">Real businesses achieving real results with the WhatsApp Business Platform.</p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-5">
        <div className="container">
          <div className="row gy-4">
            {caseStudies.map((study, idx) => (
              <div className="col-md-12" key={idx}>
                <div className="card border-0 shadow-sm">
                  <div className="card-body p-4">
                    <span className="badge text-white mb-3" style={{ backgroundColor: maroon }}>
                      {study.industry}
                    </span>

                    <h3 className="fw-bold mb-3">{study.company}</h3>

                    <h6 className="fw-semibold text-uppercase small" style={{ color: gray }}>Challenge</h6>
                    <p className="mb-4">{study.challenge}</p>

                    <h6 className="fw-semibold text-uppercase small" style={{ color: gray }}>Solution</h6>
                    <p className="mb-4">{study.solution}</p>

                    <h5 className="fw-bold mb-3">Results</h5>

                    <div className="row g-3">
                      {study.results.map((result, rIdx) => (
                        <div key={rIdx} className="col-md-4">
                          <div className="p-3 border rounded text-center">
                            <div className="h3 fw-bold mb-1" style={{ color: maroon }}>{result.value}</div>
                            <div className="fw-semibold">{result.metric}</div>
                            <div className="small" style={{ color: gray }}>{result.change}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-5 bg-white">
        <div className="container text-center">
          <h2 className="fw-bold mb-5" style={{ color: maroon }}>Our Impact</h2>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm">
                <TrendingUp size={40} style={{ color: maroon }} className="mb-3" />
                <h3 className="fw-bold" style={{ color: maroon }}>$50M+</h3>
                <p style={{ color: gray }}>Additional Revenue Generated</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm">
                <Users size={40} style={{ color: maroon }} className="mb-3" />
                <h3 className="fw-bold" style={{ color: maroon }}>500+</h3>
                <p style={{ color: gray }}>Businesses Transformed</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm">
                <Zap size={40} style={{ color: maroon }} className="mb-3" />
                <h3 className="fw-bold" style={{ color: maroon }}>2M+</h3>
                <p style={{ color: gray }}>Customer Conversations Daily</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 text-white text-center" style={{ backgroundColor: maroon }}>
        <div className="container">
          <h2 className="fw-bold mb-3">Your Success Story Starts Here</h2>
          <p className="mb-4">Join 500+ businesses already achieving exceptional results.</p>
          <Link to="/contact" className="btn btn-light fw-semibold px-4 py-2">
            Request a Case Study Consultation
          </Link>
        </div>
      </section>

    </main>
  );
}
