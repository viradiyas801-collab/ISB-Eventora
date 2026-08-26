import "../assets/css/FAQ.css";

function FAQ() {

    const faqs = [

        {
            question: "How far in advance should I book my event?",
            answer: "We recommend booking at least 2–4 weeks in advance to ensure availability and proper planning."
        },

        {
            question: "Do you provide customized event themes?",
            answer: "Yes, we create fully customized themes according to your preferences, budget and event type."
        },

        {
            question: "Can I make changes after booking?",
            answer: "Yes. Small changes can be made before the event depending on the planning stage."
        },

        {
            question: "Do you provide decoration and catering together?",
            answer: "Yes. We offer complete event management including decoration, catering and entertainment."
        }

    ];

    return (

        <section className="faq-section">

            <div className="container">

                <div className="text-center mb-5">

                    <h5 className="section-title">
                        FAQ
                    </h5>

                    <h2 className="faq-heading">
                        Frequently Asked Questions
                    </h2>

                    <p className="faq-subtitle">
                        Here are some common questions our clients ask before booking an event.
                    </p>

                </div>

                <div className="accordion" id="faqAccordion">

                    {

                        faqs.map((faq, index) => (

                            <div className="accordion-item mb-3" key={index}>

                                <h2 className="accordion-header">

                                    <button
                                        className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target={`#faq${index}`}
                                    >
                                        {faq.question}
                                    </button>

                                </h2>

                                <div
                                    id={`faq${index}`}
                                    className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                                    data-bs-parent="#faqAccordion"
                                >

                                    <div className="accordion-body">

                                        {faq.answer}

                                    </div>

                                </div>

                            </div>

                        ))

                    }

                </div>

            </div>

        </section>

    );

}

export default FAQ;