import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-left">

        <p className="hero-tag">
          BEST YOGA STUDIO
        </p>

        <h1>
          Transform Your
          <span> Mind & Body</span>
        </h1>

        <p className="hero-desc">
          Improve your physical and mental health
          through modern yoga and meditation classes.
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            Start Today
          </button>

          <button className="secondary-btn">
            Explore More
          </button>

        </div>

      </div>

      <div className="hero-right">

      <img
  src="https://images.pexels.com/photos/317157/pexels-photo-317157.jpeg"
  alt="hero"
/>

      </div>

    </section>
  );
};

export default Hero;