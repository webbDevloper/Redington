import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Hero() {
  const primary = "#8B0000"; // Mahroon
  const secondary = "#F2DCDC"; // Light Mahroon Tint
  const textDark = "#2B2B2B";
  const textMuted = "#6c757d";
  const bgLight = "#fafafa";

  return (
    <section
      className="position-relative d-flex align-items-center justify-content-center overflow-hidden"
      style={{
        minHeight: "calc(100vh - 56px)",
        background: "#ffffff",
      }}
    >
      {/* Background Blur Circles */}
      <div className="position-absolute top-0 start-0 end-0 bottom-0" style={{ zIndex: -1 }}>
        <div
          className="position-absolute rounded-circle"
          style={{
            top: "50px",
            left: "50px",
            width: "250px",
            height: "250px",
            background: primary,
            opacity: 0.08,
            filter: "blur(60px)",
          }}
        ></div>

        <div
          className="position-absolute rounded-circle"
          style={{
            bottom: "50px",
            right: "50px",
            width: "250px",
            height: "250px",
            background: secondary,
            opacity: 0.3,
            filter: "blur(60px)",
          }}
        ></div>
      </div>

      <div className="container-fluid py-5">
        <div className="row align-items-center g-4">
          {/* Left Column */}
          <div className="col-lg-6">

            {/* Badge */}
            <span
              className="badge px-3 py-2 mb-3"
              style={{
                background: secondary,
                color: primary,
                borderRadius: "50px",
              }}
            >
              Powered by Redington & Meta
            </span>

            {/* Heading */}
            <h1 className="display-4 fw-bold mb-3" style={{ color: textDark }}>
              Scale Customer Engagement on WhatsApp
            </h1>

            {/* Subtitle */}
            <p className="lead mb-4" style={{ color: textMuted }}>
              Squad Systems is a trusted partner leveraging the Redington WhatsApp Business Platform,
              providing enterprise-grade reliability powered by Meta.
            </p>

            {/* Buttons */}
            <div className="d-flex flex-column flex-sm-row gap-3 mb-4">

              <Link
                to="/contact"
                className="btn d-flex align-items-center justify-content-center gap-2 px-4 py-2"
                style={{ background: primary, color: "#fff" }}
              >
                Book a Free Consultation
                <FiArrowRight size={18} />
              </Link>

              <Link
                to="/platform"
                className="btn px-4 py-2"
                style={{
                  background: secondary,
                  color: primary,
                  border: `1px solid ${primary}`,
                }}
              >
                See a Live Demo
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-lg-6 d-none d-lg-flex justify-content-center">
            <img
              src="https://www.verloop.io/wp-content/uploads/Create-a-WhatsApp-Business-Account-1200x600.jpg"
              alt="WhatsApp Business Dashboard"
              className="img-fluid rounded shadow"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>

        {/* Stats Section */}
        <div className="container-fluid py-5" style={{ background: bgLight }}>
          <div className="row pt-4 border-top justify-content-center text-center text-sm-start">

            {[
              { value: "500+", text: "Businesses actively leveraging our WhatsApp Solutions." },
              { value: "60%", text: "Faster response rates using automated messaging workflows." },
              { value: "24/7", text: "Dedicated technical support & onboarding assistance." }
            ].map((item, i) => (
              <div key={i} className="col-12 col-md-4 mb-4">
                <h2 className="fw-bold mb-1 text-center" style={{ color: primary }}>
                  {item.value}
                </h2>
                <p className="mb-0 text-muted text-center" style={{ maxWidth: "350px", margin: "0 auto" }}>
                  {item.text}
                </p>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
