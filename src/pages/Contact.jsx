import React, { useState } from "react";
import { useUser } from "@clerk/clerk-react";

const Contact = () => {
  const { user, isSignedIn } = useUser();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus("Please fill all fields.");
      return;
    }

    setStatus("loading");

    try {
      await new Promise(res => setTimeout(res, 1000)); // مثال dummy
      setStatus("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("Failed to send message.");
    }
  };

  if (!isSignedIn) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4 bg-linear-to-br from-red-500 to-purple-600 text-white">
        <h2 className="text-3xl font-bold mb-4">You must be signed in to contact us</h2>
        <p className="text-lg">Please log in or sign up to send us a message.</p>
      </div>
    );
  }

  return (
    <div style={{background:'#1d1a43'}} className="bg-linear-to-br from-blue-500 red-purple-600 to-pink-500 min-h-screen flex flex-col items-center py-12 px-4">
      <h1 className="text-4xl font-extrabold text-white mb-10 drop-shadow-lg">
        Contact Us
      </h1>

      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-2xl p-8">
        {/* Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder={user?.fullName || "Your Name"}
            className="w-full border border-gray-300 px-4 py-3 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder={user?.emailAddresses[0]?.emailAddress || "Your Email"}
            className="w-full border border-gray-300 px-4 py-3 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message..."
            rows={6}
            className="w-full border border-gray-300 px-4 py-3 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-3 bg-linear-to-r from-red-500 to-purple-700 text-white font-bold rounded-xl shadow-lg hover:scale-105 transform transition"
          >
            {status === "loading" ? "Sending..." : "Send Message"}
          </button>

          {status && status !== "loading" && (
            <p className="text-green-600 font-semibold mt-2">{status}</p>
          )}
        </form>

        {/* Map */}
        <div className="w-full h-full rounded-2xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.123456789012!2d31.234567!3d30.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145843abc123456%3A0x123456789abcdef!2sCairo%2C%20Egypt!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
