import "./Testimonials.css";

const Testimonials = () => {
  return (
    <section className="testimonials">

      <div className="testimonials-top">

        <p className="section-tag">
          TESTIMONIALS
        </p>

        <h1>
          What Clients Say
        </h1>

      </div>

      <div className="testimonial-grid">

        <div className="testimonial-card">

          <p>
            Amazing yoga sessions and peaceful environment.
          </p>

          <h3>Priya</h3>

        </div>

        <div className="testimonial-card">

          <p>
            Professional trainers and modern classes.
          </p>

          <h3>Rahul</h3>

        </div>

        <div className="testimonial-card">

          <p>
            Best yoga studio for beginners and experts.
          </p>

          <h3>Anjali</h3>

        </div>

      </div>

    </section>
  );
};

export default Testimonials;