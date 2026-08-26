import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import ContactBanner from "../components/ContactBanner";
import ContactInfo from "../components/ContactInfo";
import ContactForm from "../components/ContactForm";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";

const Contact = () => {
  return (
    <>
        <Navbar />
        <ContactBanner />
        <ContactInfo />
        <ContactForm />
        <FAQ />

            <CTA

                title="Let's Plan Your Perfect Event"

                subtitle="Tell us about your celebration and our team will help you create unforgettable memories."

                button1="Book Now"

                button2="Contact Us"

            />
        <Footer />
    </>
  );
};

export default Contact;