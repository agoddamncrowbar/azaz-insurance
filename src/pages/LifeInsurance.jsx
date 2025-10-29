import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Contact from "../components/Contact";

const LifeInsurance = () => {
  return (
    <>
      <Header />
      <section className="pt-28 pb-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-6">
          {/* Hero intro */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-800 mb-6">
              Secure Their Future with <span className="text-blue-600">Life Insurance</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Life is unpredictable, but your family’s security shouldn’t be. At{" "}
              <strong>AZAZ Insurance</strong>, we offer life insurance plans that ensure your
              loved ones are financially protected no matter what the future holds. Because peace of mind
              today means security for tomorrow.
            </p>
          </div>

          {/* Why choose section */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/azaz-life.jpg"
                alt="Family protection"
                className="rounded-3xl shadow-xl object-cover w-full h-[400px]"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold text-gray-800">
                Why Choose AZAZ Life Insurance?
              </h2>
              <ul className="space-y-4 text-gray-700 leading-relaxed">
                <li>
                  <i className="fas fa-check-circle text-blue-600 mr-2"></i>
                  Flexible life insurance plans to fit your goals and budget.
                </li>
                <li>
                  <i className="fas fa-check-circle text-blue-600 mr-2"></i>
                  Guaranteed financial protection for your loved ones when they need it most.
                </li>
                <li>
                  <i className="fas fa-check-circle text-blue-600 mr-2"></i>
                  Option to combine savings and investment benefits for long-term growth.
                </li>
                <li>
                  <i className="fas fa-check-circle text-blue-600 mr-2"></i>
                  Hassle-free claims process and dedicated customer support.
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
              “Getting life insurance through AZAZ gave me peace of mind knowing my family’s future is secure.”
            </p>
            <p className="text-gray-500 italic">— Peter N., Mombasa</p>
          </div>
        </div>
      </section>

      {/* Contact form reuse */}
      <Contact />
      <Footer />
    </>
  );
};

export default LifeInsurance;
