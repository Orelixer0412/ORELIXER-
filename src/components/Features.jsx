function Features() {
  const features = [
    {
      title: "Premium Formulations",
      text: "Scientifically developed products for superior cleaning performance."
    },
    {
      title: "Quality Assurance",
      text: "Every batch is manufactured with strict quality control standards."
    },
    {
      title: "Fresh Manufacturing",
      text: "Products are manufactured fresh to ensure consistent performance."
    },
    {
      title: "Growing Distribution",
      text: "Designed for retailers, distributors and institutional customers."
    }
  ];

  return (
    <section className="features">

      <p className="section-tag">
        WHY ORELIXER
      </p>

      <h2>Built Around Quality.</h2>

      <div className="features-grid">

        {features.map((item, index) => (

          <div className="feature-card" key={index}>

            <div className="feature-number">
              0{index + 1}
            </div>

            <h3>{item.title}</h3>

            <p>{item.text}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Features;