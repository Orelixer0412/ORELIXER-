function Products() {
  return (
    <section className="products">

      <p className="section-tag">
        OUR PRODUCT RANGE
      </p>

      <h2>
        Premium Home Care Products
      </h2>

      <div className="product-grid">

        <div className="product-card">

          <div className="product-icon">
            🧴
          </div>

          <h3>Dishwash Liquid</h3>

          <p>
            Powerful grease removal with gentle care for your hands.
          </p>

        </div>

        <div className="product-card">

          <div className="product-icon">
            🧼
          </div>

          <h3>Floor Cleaner</h3>

          <p>
            Deep cleaning formula that leaves every floor fresh.
          </p>

        </div>

        <div className="product-card">

          <div className="product-icon">
            🚽
          </div>

          <h3>Toilet Cleaner</h3>

          <p>
            Tough stain removal with long-lasting freshness.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Products;