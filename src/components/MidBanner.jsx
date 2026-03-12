import { Link } from "react-router-dom";
import banner from "../assets/pexels-userpascal-33513532.jpg";

const MidBanner = () => {
  return (
    <div className="bg-gray-100 py-12 md:py-24">
      <div
        className="relative max-w-7xl mx-auto rounded-none md:rounded-2xl bg-cover bg-center 
        min-h-[400px] md:min-h-[500px] lg:min-h-[600px] flex items-center justify-center"
        style={{
          backgroundImage: `url(${banner})`,
        }}
      >
        {/* overlay */}
        <div className="absolute inset-0 bg-black/60 md:rounded-2xl"></div>

        {/* content */}
        <div className="relative text-center text-white px-6 max-w-3xl">
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Next-Gen Electronics at Your Fingertips
          </h1>

          <p className="text-sm sm:text-base md:text-xl mb-6 text-gray-200">
            Discover the latest tech innovations with unbeatable prices and
            free shipping on all orders.
          </p>

          <Link
            to="/products"
            className="inline-block bg-red-500 hover:bg-red-600 text-white font-semibold 
            py-2 px-5 md:py-3 md:px-6 rounded-lg transition duration-300"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MidBanner;