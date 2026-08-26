import "../assets/css/CompanyStory.css";
import aboutStory from "../assets/images/about/about-story.png";

function CompanyStory() {
    return (

        <section className="company-story">

            <div className="container">

                <div className="row align-items-center g-5">

                    <div className="col-lg-6">

                        <div className="story-image">

                            <img
                                src={aboutStory}
                                alt="About ISB Eventora"
                            />

                        </div>

                    </div>

                    <div className="col-lg-6">

                        <h5 className="section-title">
                            OUR STORY
                        </h5>

                        <h2 className="story-heading">
                            We Create Memorable Celebrations
                        </h2>

                        <p className="story-text">
                            ISB Eventora is dedicated to planning elegant weddings,
                            birthdays, baby showers, anniversaries and custom
                            celebrations with creativity, premium decoration and
                            personalized event management.
                        </p>

                        <ul className="story-list">

                            <li>✓ Professional Event Planning</li>

                            <li>✓ Premium Decoration & Themes</li>

                            <li>✓ Customer Satisfaction</li>

                            <li>✓ Experienced Team</li>

                        </ul>

                    </div>

                </div>

            </div>

        </section>

    );
}

export default CompanyStory;