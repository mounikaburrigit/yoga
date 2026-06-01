import "./TrainersSection.css";

const TrainersSection = () => {
  return (
    <section className="trainers-section">

      <div className="trainers-top">

        <p className="section-tag">
          OUR TRAINERS
        </p>

        <h1>
          Meet Professional Trainers
        </h1>

      </div>

      <div className="trainer-grid">

        <div className="trainer-card">

          <img
            src="https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200&auto=format&fit=crop"
            alt="trainer"
          />

          <div className="trainer-content">
            <h2>Sophia</h2>
            <p>Yoga Trainer</p>
          </div>

        </div>

        <div className="trainer-card">

          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop"
            alt="trainer"
          />

          <div className="trainer-content">
            <h2>Emma</h2>
            <p>Meditation Coach</p>
          </div>

        </div>

        <div className="trainer-card">

          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop"
            alt="trainer"
          />

          <div className="trainer-content">
            <h2>Daniel</h2>
            <p>Fitness Expert</p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default TrainersSection;