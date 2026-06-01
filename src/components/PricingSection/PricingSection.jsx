import "./PricingSection.css";

const PricingSection = () => {
  return (
    <section className="pricing-section">

      <div className="pricing-top">

        <p className="section-tag">
          PRICING
        </p>

        <h1>
          Membership Plans
        </h1>

      </div>

      <div className="pricing-grid">

        <div className="price-card">
          <h2>Basic</h2>
          <h1>₹999</h1>
          <p>Monthly Classes</p>
        </div>

        <div className="price-card active">
          <h2>Premium</h2>
          <h1>₹1999</h1>
          <p>Unlimited Sessions</p>
        </div>

        <div className="price-card">
          <h2>Online</h2>
          <h1>₹799</h1>
          <p>Online Yoga</p>
        </div>

      </div>

    </section>
  );
};

export default PricingSection;