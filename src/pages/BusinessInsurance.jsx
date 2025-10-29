import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Contact from "../components/Contact";

const BusinessInsurance = () => {
  return (
    <>
      <Header />
      <section className="pt-28 pb-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-6">
          {/* Hero intro */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-800 mb-6">
              Secure Your <span className="text-blue-600">Business</span>, Strengthen Your Future
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Your business is more than a livelihood — it’s your legacy. At{" "}
              <strong>AZAZ Insurance</strong>, we provide tailored protection for businesses of all sizes, 
              so you can focus on growth knowing your company, employees, and assets are fully covered.
            </p>
          </div>

          {/* Why choose section */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/azaz-business.jpg"
                alt="Business protection"
                className="rounded-3xl shadow-xl object-cover w-full h-[400px]"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold text-gray-800">
                Why Choose AZAZ Business Insurance?
              </h2>
              <ul className="space-y-4 text-gray-700 leading-relaxed">
                <li>
                  <i className="fas fa-check-circle text-blue-600 mr-2"></i>
                  Comprehensive coverage for property damage, theft, fire, and liability.
                </li>
                <li>
                  <i className="fas fa-check-circle text-blue-600 mr-2"></i>
                  Protection for employees, clients, and business equipment under one plan.
                </li>
                <li>
                  <i className="fas fa-check-circle text-blue-600 mr-2"></i>
                  Custom policies for small, medium, and enterprise-level businesses.
                </li>
                <li>
                  <i className="fas fa-check-circle text-blue-600 mr-2"></i>
                  24/7 claim support to get you back in business quickly.
                </li>
                <li>
                  <i className="fas fa-check-circle text-blue-600 mr-2"></i>
                  Affordable premiums with flexible payment options.
                </li>
              </ul>

              <div className="pt-4">
                <a
                  href="#contact"
                  className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Request a Quote
                </a>
              </div>
            </div>
          </div>

          {/* Testimonial / reassurance */}
          <div className="mt-24 bg-white rounded-3xl shadow-xl p-10 text-center">
            <p className="text-2xl text-gray-800 font-medium mb-4">
              “After a fire incident at our premises, AZAZ Insurance helped us recover faster 
              than we ever imagined. Their claim process was smooth and efficient.”
            </p>
            <p className="text-gray-500 italic">— Daniel K., Mombasa</p>
          </div>
        </div>
      </section>

      {/* Contact form reuse */}
      <Contact />
      <Footer />
    </>
  );
};

export default BusinessInsurance;
