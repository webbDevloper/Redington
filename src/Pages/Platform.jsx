import { Link } from "react-router-dom";
import { CheckCircle, Zap, BarChart3, Smartphone, TrendingUp, Shield } from "lucide-react";

export default function Platform() {
  const mahroom = "#8B1C1C";
  const gray = "#555";
  const lightGreen = "#E9FCEB";

  const useCases = [
    { industry: "E-commerce", benefit: "Abandoned cart recovery, order tracking, personalized recommendations" },
    { industry: "Finance", benefit: "Account notifications, transaction alerts, customer support at scale" },
    { industry: "Healthcare", benefit: "Appointment reminders, prescription updates, patient support" },
    { industry: "Retail", benefit: "Promotions, loyalty programs, real-time inventory updates" },
    { industry: "Services", benefit: "Booking confirmations, service updates, customer feedback" },
    { industry: "Support", benefit: "Ticket management, FAQ automation, escalation workflows" },
  ];

  return (
    <main className="container-fluid p-0 m-0">

      {/* HERO */}
      <section style={{ backgroundColor: mahroom, color: "white", padding: "80px 0" }}>
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">WhatsApp Business Platform</h1>
          <p className="lead" style={{ maxWidth: "700px" }}>
            Powered by Meta and delivered through Redington, enabling secure, scalable
            and automated customer communication.
          </p>
        </div>
      </section>

      {/* WHAT IT IS */}
      <section className="py-5" style={{ backgroundColor: lightGreen }}>
        <div className="container">
          <h2 className="fw-bold mb-4" style={{ color: mahroom }}>What It Is</h2>

          <div className="row g-4">
            <div className="col-md-6">
              <p className="fs-5" style={{ color: gray }}>
                The WhatsApp Business Platform enables enterprises to communicate with customers 
                using a secure and scalable messaging infrastructure.
              </p>
              <p className="fs-5" style={{ color: gray }}>
                Squad Systems ensures your implementation is smooth, compliant, and aligned with your business goals.
              </p>
            </div>

            <div className="col-md-6">
              <div className="border rounded p-4" style={{ borderColor: mahroom }}>
                <h3 className="fw-bold mb-3" style={{ color: mahroom }}>Key Facts</h3>
                <ul className="list-unstyled" style={{ color: gray }}>
                  <li className="mb-2 d-flex"><CheckCircle className="me-2" style={{ color: mahroom }} /> Used by 100M+ users globally</li>
                  <li className="mb-2 d-flex"><CheckCircle className="me-2" style={{ color: mahroom }} /> End-to-end encrypted</li>
                  <li className="mb-2 d-flex"><CheckCircle className="me-2" style={{ color: mahroom }} /> API-friendly for integration</li>
                  <li className="mb-2 d-flex"><CheckCircle className="me-2" style={{ color: mahroom }} /> Supports rich media messaging</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold mb-4 text-center" style={{ color: mahroom }}>Features & Benefits</h2>

          <div className="row g-4">
            {[
              { icon: Zap, title: "Automated Communication", desc: "Automate replies & workflows." },
              { icon: CheckCircle, title: "Real-Time Engagement", desc: "Connect instantly with customers." },
              { icon: TrendingUp, title: "Enterprise Scalability", desc: "Handles thousands of chats seamlessly." },
              { icon: BarChart3, title: "Analytics & Insights", desc: "Real metrics for better decisions." },
              { icon: Shield, title: "Secure & Compliant", desc: "Enterprise-grade security protection." },
              { icon: Smartphone, title: "Mobile-First", desc: "Optimized for all devices." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="col-md-6 col-lg-4">
                  <div className="p-4 border rounded h-100 text-center" style={{ borderColor: mahroom }}>
                    <Icon size={30} className="mb-3" style={{ color: mahroom }} />
                    <h5 className="fw-semibold" style={{ color: mahroom }}>{item.title}</h5>
                    <p className="small" style={{ color: gray }}>{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* USE CASES */}
      <section className="py-5" style={{ backgroundColor: lightGreen }}>
        <div className="container">
          <h2 className="fw-bold mb-4" style={{ color: mahroom }}>Industry Use Cases</h2>

          <div className="row g-4">
            {useCases.map((u, i) => (
              <div key={i} className="col-md-6 col-lg-4">
                <div className="p-4 border rounded h-100" style={{ borderColor: mahroom }}>
                  <h5 className="fw-semibold" style={{ color: mahroom }}>{u.industry}</h5>
                  <p className="small" style={{ color: gray }}>{u.benefit}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-5 text-center" style={{ backgroundColor: mahroom, color: "white" }}>
        <div className="container">
          <h2 className="fw-bold mb-3">Ready to Explore?</h2>
          <p className="mb-4">Book a live product walk-through with our experts.</p>
          <Link to="/contact" className="btn btn-light px-4 py-2 fw-semibold" style={{ color: mahroom }}>
            Schedule a Demo
          </Link>
        </div>
      </section>

    </main>
  );
}
