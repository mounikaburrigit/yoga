import "./WhyChooseUs.css";

const WhyChooseUs = () => {
  return (
    <section className="why-choose">

      <div className="choose-left">

        <p className="section-tag">
          WHY CHOOSE US
        </p>

        <h1>
          Best Yoga Experience
        </h1>

        <div className="choose-items">

          <div className="choose-card">
            <h3>Professional Trainers</h3>

            <p>
              Learn from certified yoga experts.
            </p>
          </div>

          <div className="choose-card">
            <h3>Modern Studio</h3>

            <p>
              Peaceful and premium yoga environment.
            </p>
          </div>

          <div className="choose-card">
            <h3>Online Sessions</h3>

            <p>
              Join classes from anywhere.
            </p>
          </div>

        </div>

      </div>

      <div className="choose-right">

    <img
  src="https://images.pexels.com/photos/1812964/pexels-photo-1812964.jpeg"
  alt="choose"
/>

      </div>

    </section>
  );
};

export default WhyChooseUs;