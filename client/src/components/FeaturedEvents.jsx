import "../assets/css/FeaturedEvents.css";

import gallery1 from "../assets/images/gallery/gallery1.png";
import gallery2 from "../assets/images/gallery/gallery2.png";
import gallery3 from "../assets/images/gallery/gallery3.png";

function FeaturedEvents() {

    const featured = [

        {
            image: gallery1,
            title: "Luxury Wedding",
            category: "Wedding"
        },

        {
            image: gallery2,
            title: "Royal Birthday",
            category: "Birthday"
        },

        {
            image: gallery3,
            title: "Elegant Baby Shower",
            category: "Baby Shower"
        }

    ];

    return (

        <section className="featured-section">

            <div className="container">

                <div className="text-center mb-5">

                    <h5 className="section-title">
                        FEATURED EVENTS
                    </h5>

                    <h2 className="featured-heading">
                        Our Most Loved Celebrations
                    </h2>

                    <p className="featured-subtitle">
                        Take a look at some of our beautifully designed
                        celebrations that created unforgettable memories.
                    </p>

                </div>

                <div className="row g-4">

                    {

                        featured.map((item,index)=>(

                            <div className="col-lg-4" key={index}>

                                <div className="featured-card">

                                    <img
                                        src={item.image}
                                        alt={item.title}
                                    />

                                    <div className="featured-content">

                                        <span>{item.category}</span>

                                        <h3>{item.title}</h3>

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

export default FeaturedEvents;