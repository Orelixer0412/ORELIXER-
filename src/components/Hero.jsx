function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <span className="hero-badge">
          ● Premium Home Care Manufacturer
        </span>

        <h1>
          Cleaning Products
          <br />
          Built For
          <span> Modern Living.</span>
        </h1>

        <p>
          ORELIXER develops premium home care solutions with high-performance
          formulations, consistent quality, and manufacturing standards you can trust.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Explore Products
          </button>

          <button className="secondary-btn">
            Become a Distributor
          </button>
        </div>

        <div className="hero-highlights">

          <div>
            <h3>Premium</h3>
            <p>Quality</p>
          </div>

          <div>
            <h3>Scientific</h3>
            <p>Formulations</p>
          </div>

          <div>
            <h3>Trusted</h3>
            <p>Manufacturing</p>
          </div>

        </div>

      </div>

      <div className="hero-right">

        <div className="hero-circle"></div>

        <div className="hero-product">
          PRODUCT
          <br />
          RENDER
        </div>

      </div>

    </section>
  );
}

export default Hero;