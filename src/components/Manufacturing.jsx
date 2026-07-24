function Manufacturing() {

    const steps = [
        {
            no: "01",
            title: "Research",
            text: "Every formulation begins with careful research and product development."
        },
        {
            no: "02",
            title: "Manufacturing",
            text: "Products are manufactured using quality-controlled production processes."
        },
        {
            no: "03",
            title: "Quality Check",
            text: "Every batch is inspected before packaging and dispatch."
        },
        {
            no: "04",
            title: "Distribution",
            text: "Products reach distributors and retailers with reliable logistics."
        }
    ];

    return (

        <section className="manufacturing">

            <p className="section-tag">
                HOW WE WORK
            </p>

            <h2>
                Manufacturing Excellence
            </h2>

            <div className="timeline">

                {steps.map(step => (

                    <div className="timeline-card" key={step.no}>

                        <span>{step.no}</span>

                        <h3>{step.title}</h3>

                        <p>{step.text}</p>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default Manufacturing;