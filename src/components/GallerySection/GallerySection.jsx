import "./GallerySection.css";

const GallerySection = () => {

  return (

    <section className="gallery-section">

      <div className="gallery-top">

        <p className="section-tag">
          GALLERY
        </p>

        <h1>
          Explore Our Yoga Moments
        </h1>

        <p>
          Experience peaceful yoga sessions,
          meditation and wellness lifestyle.
        </p>

      </div>

      <div className="gallery-grid">

        <div className="gallery-card">
          <img
            src="https://images.pexels.com/photos/317157/pexels-photo-317157.jpeg"
            alt="gallery"
          />
        </div>

        <div className="gallery-card">
          <img
            src="https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg"
            alt="gallery"
          />
        </div>

        <div className="gallery-card">
          <img
            src="https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg"
            alt="gallery"
          />
        </div>

        <div className="gallery-card">
          <img
            src="https://images.pexels.com/photos/1812964/pexels-photo-1812964.jpeg"
            alt="gallery"
          />
        </div>

        <div className="gallery-card">
          <img
            src="https://images.pexels.com/photos/4325465/pexels-photo-4325465.jpeg"
            alt="gallery"
          />
        </div>

        <div className="gallery-card">
          <img
            src="https://images.pexels.com/photos/868483/pexels-photo-868483.jpeg"
            alt="gallery"
          />
        </div>

      </div>

    </section>

  );

};

export default GallerySection;