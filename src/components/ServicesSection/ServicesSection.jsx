import "./ServicesSection.css";

const ServicesSection = () => {
  return (
    <section className="services-section">

      <div className="services-top">

        <p className="section-tag">
          OUR SERVICES
        </p>

        <h1>
          Yoga Programs For Everyone
        </h1>

      </div>

      <div className="services-grid">

        <div className="service-card">

          <h2>Power Yoga</h2>

          <p>
            Improve body strength and flexibility.
          </p>

        </div>

        <div className="service-card">

          <h2>Meditation</h2>

          <p>
            Relax your mind with guided meditation.
          </p>

        </div>

        <div className="service-card">

          <h2>Online Classes</h2>

          <p>
            Attend yoga sessions from anywhere.
          </p>

        </div>

      </div>

    </section>
  );
};

export default ServicesSection;