import {
  MdMessage,
  MdElectricBolt,
  MdTrendingUp,
  MdShield,
  MdBarChart,
  MdPhone,
} from "react-icons/md";

export default function Features() {
  const features = [
    {
      icon: MdMessage,
      image: "https://cdn-icons-png.flaticon.com/512/9068/9068979.png",
      title: "Automated Communication",
      description:
        "Use tools to automate responses, sort messages, and quickly reply to customers at scale.",
    },
    {
      icon: MdElectricBolt,
      image: "https://cdn-icons-png.flaticon.com/512/1041/1041916.png",
      title: "Real-Time Conversations",
      description:
        "Engage with customers in a more direct and immediate way for superior support.",
    },
    {
      icon: MdTrendingUp,
      image: "https://cdn-icons-png.flaticon.com/512/4961/4961768.png",
      title: "Scalability Built In",
      description:
        "Handles large numbers of customer interactions that grow with your business needs.",
    },
    {
      icon: MdShield,
      image: "https://cdn-icons-png.flaticon.com/512/1042/1042269.png",
      title: "Enterprise Integration",
      description:
        "Connect seamlessly with Salesforce, HubSpot, ERP, and e-commerce platforms.",
    },
    {
      icon: MdBarChart,
      image: "https://cdn-icons-png.flaticon.com/512/4149/4149677.png",
      title: "Enhanced Customer Journey",
      description:
        "Support the entire customer lifecycle, from acquisition to loyalty and retention.",
    },
    {
      icon: MdPhone,
      image: "https://cdn-icons-png.flaticon.com/512/5974/5974907.png",
      title: "Mobile-First Solution",
      description:
        "Built for WhatsApp, the platform your customers already use every day.",
    },
  ];

  return (
    <section className="py-5" style={{ backgroundColor: "#FFFFFF" }}>
      <div className="container-fluid">

        {/* Section Header */}
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ color: "#8B1C1C" }}>
            Why Choose Squad Systems?
          </h2>
          <p
            className="text-muted"
            style={{ maxWidth: "650px", margin: "0 auto", color: "#555555" }}
          >
            The WhatsApp Business Platform unlocks powerful capabilities for enterprise communication
            and customer engagement.
          </p>
        </div>

        {/* Card Grid */}
        <div className="row g-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="col-12 col-md-6 col-lg-4">
                <div
                  className="card h-100 text-center border-0 p-4"
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: "12px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
                    transition: "0.3s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.boxShadow =
                      "0 8px 20px rgba(139, 28, 28, 0.2)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.boxShadow =
                      "0 2px 10px rgba(0,0,0,0.08)")
                  }
                >
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="mx-auto mb-3"
                    style={{ width: "60px", height: "60px", objectFit: "contain" }}
                  />

                  <div className="d-flex justify-content-center mb-3">
                    <Icon size={32} style={{ color: "#8B1C1C" }} />
                  </div>

                  <h5 className="fw-bold" style={{ color: "#8B1C1C" }}>
                    {feature.title}
                  </h5>

                  <p className="small" style={{ color: "#555555" }}>
                    {feature.description}
                  </p>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
