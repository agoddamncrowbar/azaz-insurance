import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const faqs = [
  {
    question: "What types of insurance does AZAZ Insurance offer?",
    answer:
      "We offer a wide range of insurance solutions including auto, home, life, and business insurance. Each policy is customizable to meet your unique needs and budget.",
  },
  {
    question: "How can I get a quote?",
    answer:
      "You can request a personalized quote directly through our website by visiting the contact page or using the 'Request a Quote' button on any of our insurance pages.",
  },
  {
    question: "What should I do if I need to file a claim?",
    answer:
      "Our claims process is fast and transparent. Simply reach out to our claims department through the contact form or your assigned agent, and we’ll guide you every step of the way.",
  },
  {
    question: "Do you offer coverage for small businesses?",
    answer:
      "Yes. We provide tailored business insurance packages for startups, SMEs, and large enterprises to protect against property damage, liability, and employee-related risks.",
  },
  {
    question: "Can I bundle multiple insurance policies for a discount?",
    answer:
      "Absolutely! You can bundle multiple policies—such as auto, home, and life insurance—to enjoy special discounts and simplified management of your coverage.",
  },
  {
    question: "How do I contact customer support?",
    answer:
      "You can reach our friendly support team anytime via our contact page, phone, or email. We’re here to assist you 24/7.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-blue-50 to-white text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find answers to some of the most common questions about our insurance products and services.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-gray-200 py-6 cursor-pointer"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">{faq.question}</h2>
                <span className="text-blue-600 text-2xl font-bold">
                  {openIndex === index ? "−" : "+"}
                </span>
              </div>

              {openIndex === index && (
                <p className="mt-3 text-gray-600 leading-relaxed">{faq.answer}</p>
              )}
            </div>
          ))}

          {/* Contact Button */}
          <div className="text-center mt-12">
            <a
              href="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Still have questions? Contact us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default FAQ;
