import "../assets/css/WhyChooseUs.css";

function WhyChooseUs() {

    const features = [

        {
            title: "Experienced Team",
            desc: "Our professional team carefully plans every detail to deliver memorable celebrations."
        },

        {
            title: "Creative Decoration",
            desc: "Unique themes and premium decorations designed according to your event style."
        },

        {
            title: "Affordable Packages",
            desc: "Flexible pricing options that fit every budget without compromising quality."
        },

        {
            title: "On-Time Execution",
            desc: "Every event is managed professionally with perfect timing and smooth coordination."
        }

    ];

    return (

        <section className="why-section">

            <div className="container">

                <div className="text-center mb-5">

                    <h5 className="section-title">
                        WHY CHOOSE US
                    </h5>

                    <h2 className="why-heading">
                        Why Clients Choose ISB Eventora
                    </h2>

                    <p className="why-subtitle">
                        We combine creativity, professionalism and attention to detail
                        to make every celebration unforgettable.
                    </p>

                </div>

                <div className="row g-4">

                    {

                        features.map((item,index)=>(

                            <div className="col-lg-3 col-md-6" key={index}>

                                <div className="why-card">

                                    <h4>{item.title}</h4>

                                    <p>{item.desc}</p>

                                </div>

                            </div>

                        ))

                    }

                </div>

            </div>

        </section>

    );

}

export default WhyChooseUs;