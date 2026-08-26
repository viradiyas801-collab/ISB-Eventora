import "../assets/css/EventProcess.css";

function EventProcess() {

    const process = [

        {
            number: "01",
            title: "Consultation",
            desc: "We understand your event requirements, budget and expectations."
        },

        {
            number: "02",
            title: "Planning",
            desc: "Our team prepares themes, decorations and complete event planning."
        },

        {
            number: "03",
            title: "Execution",
            desc: "We organize and manage every detail to deliver a perfect celebration."
        },

        {
            number: "04",
            title: "Celebrate",
            desc: "Enjoy your memorable event while we take care of everything."
        }

    ];

    return (

        <section className="process-section">

            <div className="container">

                <div className="text-center mb-5">

                    <h5 className="section-title">
                        HOW WE WORK
                    </h5>

                    <h2 className="process-heading">
                        Our Simple Event Planning Process
                    </h2>

                    <p className="process-subtitle">
                        We follow a smooth and organized process to make every celebration unforgettable.
                    </p>

                </div>

                <div className="row g-4">

                    {
                        process.map((item,index)=>(

                            <div className="col-lg-3 col-md-6" key={index}>

                                <div className="process-card">

                                    <div className="process-number">
                                        {item.number}
                                    </div>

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

export default EventProcess;