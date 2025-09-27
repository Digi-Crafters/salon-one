import AboutUs from "@/components/AboutUs";
import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Team from "@/components/Team";

import React from "react";

const page = () => {
  return (
    <div>
      <Hero />
      <Services />
      <AboutUs />
      <Team/>
      <ContactUs/>
      <Footer/>
    </div>
  );
};

export default page;
