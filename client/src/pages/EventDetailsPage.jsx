import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import BirthdayDetails from "../components/BirthdayDetails";
import WeddingDetails from "../components/WeddingDetails";
import BabyShowerDetails from "../components/BabyShowerDetails";
import EngagementDetails from "../components/EngagementDetails";
import AnniversaryDetails from "../components/AnniversaryDetails";
import CustomEventDetails from "../components/CustomEventDetails";

import FAQ from "../components/FAQ";
import CTA from "../components/CTA";

function EventDetailsPage() {

    const { eventName } = useParams();

    let EventComponent;

    switch (eventName) {

        case "birthday":
            EventComponent = BirthdayDetails;
            break;

        case "wedding":
            EventComponent = WeddingDetails;
            break;

        case "baby-shower":
            EventComponent = BabyShowerDetails;
            break;

        case "engagement":
            EventComponent = EngagementDetails;
            break;

        case "anniversary":
            EventComponent = AnniversaryDetails;
            break;

        case "custom-events":
            EventComponent = CustomEventDetails;
            break;

        default:
            EventComponent = BirthdayDetails;

    }

    return (

        <>

            <Navbar />

            <EventComponent />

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

export default EventDetailsPage;