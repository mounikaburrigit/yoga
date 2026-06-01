import "./AboutSection.css";

const AboutSection = () => {
  return (
    <section className="about-section">

      <div className="about-image">

        <img
          src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1200&auto=format&fit=crop"
          alt="about"
        />

      </div>

      <div className="about-content">

        <p className="section-tag">
          ABOUT US
        </p>

        <h1>
          Experience Modern Yoga Lifestyle
        </h1>

        <p>
          Our yoga programs help improve flexibility,
          mental peace and healthy lifestyle through
          professional yoga practices.
        </p>

        <div className="about-stats">

          <div className="stat-card">
            <h2>10+</h2>
            <span>Years Experience</span>
          </div>

          <div className="stat-card">
            <h2>5000+</h2>
            <span>Happy Clients</span>
          </div>

        </div>

      </div>

    </section>
  );
};

export default AboutSection;