import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Contact from "../components/Contact";

const ContactPage = () => {
  return (
    <>
      <Header />

      {/* Hero / Banner */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white py-20 text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            We're here to help you with all your insurance needs — reach out for quotes, questions, or expert advice.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <Contact />

      <Footer />
    </>
  );
};

export default ContactPage;
