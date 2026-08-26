import "../assets/css/Team.css";

import team1 from "../assets/images/team/team1.png";
import team2 from "../assets/images/team/team2.png";
import team3 from "../assets/images/team/team3.png";

function Team() {
    return (

        <section className="team-section">

            <div className="container">

                <div className="text-center mb-5">

                    <h5 className="section-title">
                        OUR TEAM
                    </h5>

                    <h2 className="team-heading">
                        Meet Our Professional Team
                    </h2>

                    <p className="team-subtitle">
                        Our experienced team works with creativity, dedication
                        and attention to every detail to make every celebration
                        truly memorable.
                    </p>

                </div>

                <div className="row g-4">

                    <div className="col-lg-4 col-md-6">

                        <div className="team-card">

                            <img src={team1} alt="Founder" />

                            <h4>Rohit Sharma</h4>

                            <span>Founder & Event Director</span>

                        </div>

                    </div>

                    <div className="col-lg-4 col-md-6">

                        <div className="team-card">

                            <img src={team2} alt="Planner" />

                            <h4>Ritika Sajhde</h4>

                            <span>Senior Event Planner</span>

                        </div>

                    </div>

                    <div className="col-lg-4 col-md-6">

                        <div className="team-card">

                            <img src={team3} alt="Decoration Manager" />

                            <h4>Samaira Sharma</h4>

                            <span>Decoration Manager</span>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );
}

export default Team;