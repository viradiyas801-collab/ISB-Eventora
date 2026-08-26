import React from "react";
import "../assets/css/ContactInfo.css";

import visitIcon from "../assets/images/contact/visit-us.png";
import callIcon from "../assets/images/contact/call-us.png";
import emailIcon from "../assets/images/contact/email-us.png";

function ContactInfo() {
  return (
    <section className="contact-info-section">

      <div className="container">

        <div className="row g-4">

          {/* Address */}

          <div className="col-lg-4 col-md-6">

            <div className="contact-card">

                <div className="contact-icon">
                    <img src={visitIcon} alt="Visit Us" />
                </div>

                <h3>Visit Us</h3>

                <p>ISB Eventora</p>

                <p>Surat, Gujarat</p>

                <p>India</p>

            </div>

          </div>

          {/* Phone */}

          <div className="col-lg-4 col-md-6">

            <div className="contact-card">

                <div className="contact-icon">
                    <img src={callIcon} alt="Call Us" />
                </div>

                <h3>Call Us</h3>

                <p>+91 98765 43210</p>

                <p>Mon - Sat</p>

                <p>9:00 AM - 7:00 PM</p>

            </div>

          </div>

          {/* Email */}

          <div className="col-lg-4 col-md-12">

            <div className="contact-card">

                <div className="contact-icon">
                    <img src={emailIcon} alt="Email Us" />
                </div>

                <h3>Email Us</h3>

                <p>info@isbeventora.com</p>

                <p>support@isbeventora.com</p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default ContactInfo;