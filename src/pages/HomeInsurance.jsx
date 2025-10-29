import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Contact from "../components/Contact";

const HomeInsurance = () => {
  return (
    <>
      <Header />
      <section className="pt-28 pb-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-6">
          {/* Hero intro */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-800 mb-6">
              Protect Your <span className="text-blue-600">Home</span>, Safeguard Your Peace
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Your home is more than just walls and a roof — it’s where your memories, family, 
              and dreams live. At <strong>AZAZ Insurance</strong>, we understand the emotional 
              and financial value of your home. That’s why we provide flexible, affordable, and 
              reliable home-insurance policies tailored to your unique needs.
            </p>
          </div>

          {/* Why choose section */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/azaz-home.jpg"
                alt="Protected home"
                className="rounded-3xl shadow-xl object-cover w-full h-[400px]"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold text-gray-800">Why Choose AZAZ Home Insurance?</h2>
              <ul className="space-y-4 text-gray-700 leading-relaxed">
                <li>
                  <i className="fas fa-check-circle text-blue-600 mr-2"></i>
                  Comprehensive coverage for fire, theft, floods, and natural disasters.
                </li>
                <li>
                  <i className="fas fa-check-circle text-blue-600 mr-2"></i>
                  Fast, transparent claim processing with dedicated support.
                </li>
                <li>
                  <i className="fas fa-check-circle text-blue-600 mr-2"></i>
                  Optional add-ons for valuable items, personal liability, and temporary housing.
                </li>
                <li>
                  <i className="fas fa-check-circle text-blue-600 mr-2"></i>
                  Competitive premiums that don’t compromise on protection.
                </li>
              </ul>

              <div className="pt-4">
                <a
                  href="#contact"
                  className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Request a Callback
                </a>
              </div>
            </div>
          </div>

          {/* Testimonial / reassurance */}
          <div className="mt-24 bg-white rounded-3xl shadow-xl p-10 text-center">
            <p className="text-2xl text-gray-800 font-medium mb-4">
              “AZAZ Insurance handled our home claim with speed and care.  
              We felt supported every step of the way.”
            </p>
            <p className="text-gray-500 italic">— Grace M., Nairobi</p>
          </div>
        </div>
      </section>

      {/* Contact form reuse */}
      <Contact />
      <Footer />
    </>
  );
};

export default HomeInsurance;
