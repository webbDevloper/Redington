import Features from "../components/Featuers"
import Hero from "../components/Hero"
function CTASection() {
  return (
    <section
      className="text-white py-5"
      style={{ backgroundColor: "#1c8b34ff" }} // Mahroom Background
    >
      <div className="container text-center">
        <h2 className="display-5 fw-bold mb-3">
          Ready to Scale Your Customer Engagement?
        </h2>

        <p className="lead mb-4" style={{ color: "#F8F9FA" }}>
          Start your free consultation today and see how Squad Systems can transform your customer communication with WhatsApp.
        </p>

        <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">

          {/* Solid White Button */}
          <a
            href="/contact"
            className="btn btn-lg px-4"
            style={{
              backgroundColor: "#FFFFFF",
              color: "#8B1C1C",
              fontWeight: "600",
              borderRadius: "6px",
            }}
          >
            Book Free Consultation
          </a>

          {/* Outline Button with Hover */}
          <a
            href="https://wa.me/1234567890?text=Hello%20Squad%20Systems%2C%20I%27d%20like%20a%20demo%20of%20the%20WhatsApp%20Business%20Platform."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-lg px-4"
            style={{
              border: "2px solid #FFFFFF",
              color: "#FFFFFF",
              fontWeight: "600",
              borderRadius: "6px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#FFFFFF";
              e.currentTarget.style.color = "#8B1C1C";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "#FFFFFF";
            }}
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}


export default function Home() {
  return (
    <main className="d-flex flex-column min-vh-100">
      <Hero />
      <Features />
      <CTASection />
    </main>
  );
}
