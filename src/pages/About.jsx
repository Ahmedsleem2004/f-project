import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex justify-center items-start py-20 px-4 bg-gray-50">
      <div className="max-w-3xl w-full bg-white rounded-xl shadow-lg p-10 space-y-8">
        <h1 className="text-3xl font-bold text-center">About Zaptro</h1>

        <p className="text-gray-700">
          Welcome to <span className="text-red-600 font-semibold">Zaptro</span>, your one-stop destination for the latest and greatest in electronics. From cutting-edge gadgets to must-have accessories, we’re here to power up your tech life with premium products and unbeatable service.
        </p>

        <h2 className="text-xl font-bold text-red-600">Our Mission</h2>
        <p className="text-gray-700">
          At Zaptro, our mission is to make innovative technology accessible to everyone. We’re passionate about connecting people with the tools and tech they need to thrive in a digital world — all at competitive prices and delivered with speed and care.
        </p>

        <h2 className="text-xl font-bold text-red-600">Why Choose Zaptro?</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Top-quality electronic products from trusted brands</li>
          <li>Lightning-fast and secure shipping</li>
          <li>Reliable customer support, always ready to help</li>
          <li>Easy returns and hassle-free shopping experience</li>
        </ul>

        <h2 className="text-xl font-bold text-red-600">Our Vision</h2>
        <p className="text-gray-700">
          We envision a future where technology elevates everyday life. At Zaptro, we’re committed to staying ahead of the curve, offering cutting-edge solutions that are both practical and affordable.
        </p>

        <h3 className="text-red-600 font-semibold text-lg text-center">
          Join the Zaptro Family
        </h3>
        <p className="text-gray-700 text-center">
          Whether you’re a tech enthusiast, a professional, or just looking for something cool and functional — Zaptro has something for everyone.
        </p>

        <div className="flex justify-center mt-4">
          <button
            onClick={() => navigate("/products")}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-semibold transition"
          >
            Start Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
