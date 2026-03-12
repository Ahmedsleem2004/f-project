import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300  ">
      {/* Top Icons Section */}
      <div className="border-b border-slate-700">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 py-6 px-4 text-center">
          <div>
            <p className="font-semibold text-white">Free Shipping</p>
            <p className="text-sm text-gray-400">On orders over $100</p>
          </div>
          <div>
            <p className="font-semibold text-white">Secure Payment</p>
            <p className="text-sm text-gray-400">100% protected payments</p>
          </div>
          <div>
            <p className="font-semibold text-white">Easy Returns</p>
            <p className="text-sm text-gray-400">30-day return policy</p>
          </div>
          <div>
            <p className="font-semibold text-white">24/7 Support</p>
            <p className="text-sm text-gray-400">Dedicated customer service</p>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-red-500 mb-3">Zaptro</h2>
          <p className="text-sm text-gray-400 mb-4">
            Powering Your World with the Best in Electronics.
          </p>
          <p className="text-sm text-gray-400">
            123 Electronics St, Style City, NY 10001
          </p>
          <p className="text-sm text-gray-400">Email: support@zaptro.com</p>
          <p className="text-sm text-gray-400">Phone: (123) 456-7890</p>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-white font-semibold mb-4">Customer Service</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="hover:text-white cursor-pointer">Contact Us</li>
            <li className="hover:text-white cursor-pointer">Shipping & Returns</li>
            <li className="hover:text-white cursor-pointer">FAQs</li>
            <li className="hover:text-white cursor-pointer">Order Tracking</li>
            <li className="hover:text-white cursor-pointer">Size Guide</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <Facebook className="cursor-pointer hover:text-white" />
            <Instagram className="cursor-pointer hover:text-white" />
            <Twitter className="cursor-pointer hover:text-white" />
            <Youtube className="cursor-pointer hover:text-white" />
          </div>
        </div>

        {/* Subscribe */}
        <div>
          <h3 className="text-white font-semibold mb-4">Stay in the Loop</h3>
          <p className="text-sm text-gray-400 mb-4">
            Subscribe to get special offers, free giveaways, and more
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full px-3 py-2 rounded-l-md text-red-700 outline-none bg-white"
            />
            <button className="bg-red-600 px-4 py-2 rounded-r-md text-white hover:bg-red-700">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-700 py-4 text-center text-sm text-gray-400">
        © 2025 <span className="text-red-500">Zaptro</span>. All rights reserved
      </div>
    </footer>
  );
};

export default Footer;
