import React, { useState } from "react";
import { Phone, Mail, Share2, Facebook, Twitter, Linkedin, Send } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    insuranceType: "",
    message: "",
  });

  const [status, setStatus] = useState({ loading: false, success: "", error: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: "", error: "" });

    try {
      const response = await fetch("http://localhost/azazinsurance/sendmail.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({ loading: false, success: "Your message has been sent successfully.", error: "" });
        setForm({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          insuranceType: "",
          message: "",
        });
      } else {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setStatus({ loading: false, success: "", error: err.message });
    }
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Get In Touch</h2>
          <p className="text-xl text-gray-600">
            Ready to protect what matters most? Contact us today for a free consultation.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="bg-gray-50 p-8 rounded-xl space-y-6 shadow-md"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Insurance Type</label>
                <select
                  name="insuranceType"
                  value={form.insuranceType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select insurance type</option>
                  <option>Auto Insurance</option>
                  <option>Home Insurance</option>
                  <option>Life Insurance</option>
                  <option>Business Insurance</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="4"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tell us about your insurance needs"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className={`w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition duration-300 ${
                  status.loading ? "opacity-75 cursor-not-allowed" : ""
                }`}
              >
                <Send className="w-5 h-5" />
                {status.loading ? "Sending..." : "Send Message"}
              </button>

              {/* Status messages */}
              {status.success && (
                <p className="text-green-600 font-medium text-center mt-3">
                  {status.success}
                </p>
              )}
              {status.error && (
                <p className="text-red-600 font-medium text-center mt-3">
                  {status.error}
                </p>
              )}
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-xl">
              <div className="flex items-center space-x-3 mb-3">
                <Phone className="text-blue-600 w-5 h-5" />
                <h4 className="font-bold text-gray-800">Phone</h4>
              </div>
              <p className="text-gray-600">+254703797714</p>
            </div>

            <div className="bg-blue-50 p-6 rounded-xl">
              <div className="flex items-center space-x-3 mb-3">
                <Mail className="text-blue-600 w-5 h-5" />
                <h4 className="font-bold text-gray-800">Email</h4>
              </div>
              <p className="text-gray-600">info@azaz.co.ke</p>
            </div>

            <div className="bg-blue-50 p-6 rounded-xl">
              <div className="flex items-center space-x-3 mb-4">
                <Share2 className="text-blue-600 w-5 h-5" />
                <h4 className="font-bold text-gray-800">Follow Us</h4>
              </div>
              <div className="flex space-x-4">
                <a
                  href="https://www.facebook.com/azaz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition duration-300"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://x.com/azaz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition duration-300"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/azaz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition duration-300"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
