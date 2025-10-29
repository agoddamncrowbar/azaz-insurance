import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MissionSection from "../components/Mission";
import { CheckCircle2 } from "lucide-react";


const About = () => {
  return (
    <>
      <Header />
      <section className="pt-28 pb-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-6">
          {/* Intro Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-800 mb-6">
              About <span className="text-blue-600">AZAZ Insurance</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              At <strong>AZAZ Insurance</strong>, we’re committed to one simple mission — 
              <span className="text-blue-600 font-medium"> protecting what matters most.</span> 
              Since our founding, we’ve built a reputation for reliability, transparency, 
              and personalized insurance solutions designed to give our clients peace of mind.
            </p>
          </div>

          {/* Core Values */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/azaz-team.jpg"
                alt="AZAZ Insurance Team"
                className="rounded-3xl shadow-xl object-cover w-full h-[400px]"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-semibold text-gray-800">Who We Are</h2>
              <p className="text-gray-700 leading-relaxed">
                We're a team of passionate professionals with decades of combined 
                experience in the insurance industry. Our goal is to provide 
                individuals, families, and businesses with smart, flexible, and 
                affordable coverage that grows with them.
              </p>

              <h3 className="text-2xl font-semibold text-gray-800">Our Values</h3>
              <ul className="space-y-4 text-gray-700 leading-relaxed">
                <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mt-1 mr-3" />
                    <span>Integrity in every policy and every promise.</span>
                </li>
                <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mt-1 mr-3" />
                    <span>Customer-first approach to every interaction.</span>
                </li>
                <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mt-1 mr-3" />
                    <span>Innovation through technology-driven solutions.</span>
                </li>
                <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mt-1 mr-3" />
                    <span>Commitment to swift, transparent claims handling.</span>
                </li>
                </ul>


              <div className="pt-4">
                <a
                  href="#contact"
                  className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Talk to Our Team
                </a>
              </div>
            </div>
          </div>

         < MissionSection />

        </div>
      </section>
      <Footer />
    </>
  );
};

export default About;
