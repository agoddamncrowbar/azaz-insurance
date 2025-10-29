import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Contact from "../components/Contact";
import { CheckCircle } from "lucide-react";

const AutoInsurance = () => {
  return (
    <>
      <Header />
      <section className="pt-28 pb-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-6">
          {/* Hero intro */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-800 mb-6">
              Drive with <span className="text-blue-600">Confidence</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Whether it’s your daily commute or a weekend getaway, your vehicle 
              deserves the best protection. At <strong>AZAZ Insurance</strong>, 
              we offer flexible and comprehensive auto insurance plans that keep 
              you covered — no matter where the road takes you.
            </p>
          </div>

          {/* Why choose section */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/azaz-auto.jpg"
                alt="Protected car"
                className="rounded-3xl shadow-xl object-cover w-full h-[400px]"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold text-gray-800">
                Why Choose AZAZ Auto Insurance?
              </h2>
              <ul className="space-y-4 text-gray-700 leading-relaxed">
                <li className="flex items-start">
                  <CheckCircle className="text-blue-600 w-5 h-5 mt-1 mr-2" />
                  Comprehensive and third-party coverage for all vehicle types.
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-blue-600 w-5 h-5 mt-1 mr-2" />
                  24/7 roadside assistance and emergency support.
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-blue-600 w-5 h-5 mt-1 mr-2" />
                  Quick and stress-free claims processing.
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-blue-600 w-5 h-5 mt-1 mr-2" />
                  Affordable premiums with flexible payment plans.
                </li>
              </ul>

              <div className="pt-4">
                <a
                  href="#contact"
                  className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Get a Free Quote
                </a>
              </div>
            </div>
          </div>

          {/* Testimonial / reassurance */}
          <div className="mt-24 bg-white rounded-3xl shadow-xl p-10 text-center">
            <p className="text-2xl text-gray-800 font-medium mb-4">
              “AZAZ made my car insurance renewal so simple and stress-free.  
              I feel safer every time I hit the road.”
            </p>
            <p className="text-gray-500 italic">— Daniel K., Mombasa</p>
          </div>
        </div>
      </section>

      {/* Reuse the Contact component */}
      <Contact />
      <Footer />
    </>
  );
};

export default AutoInsurance;
