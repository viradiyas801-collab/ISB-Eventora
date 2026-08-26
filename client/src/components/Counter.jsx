import "../assets/css/Counter.css";

function Counter() {
  return (
    <section className="counter-section">

      <div className="container">

        <div className="row text-center">

          <div className="col-lg-3 col-md-6">

            <div className="counter-box">

              <h2>500+</h2>

              <div className="counter-line"></div>

              <p>Happy Clients</p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="counter-box">

              <h2>800+</h2>

              <div className="counter-line"></div>

              <p>Events Completed</p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="counter-box">

              <h2>10+</h2>

              <div className="counter-line"></div>

              <p>Years Experience</p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="counter-box">

              <h2>100%</h2>

              <div className="counter-line"></div>

              <p>Customer Satisfaction</p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Counter;