import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import BookingHero from "../components/BookingHero";
import BookingForm from "../components/BookingForm";
import WhyChooseUs from "../components/WhyChooseUs-b";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";

import "../assets/css/Booking.css";

function Booking() {

    return (

        <>

            <Navbar />

            <BookingHero />

            <BookingForm />

            <WhyChooseUs />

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

}

export default Booking;