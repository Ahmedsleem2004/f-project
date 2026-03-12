import React, { useEffect } from "react";
import { getData } from "../context/DataContext";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Autoplay, Pagination, Navigation } from "swiper";
import Category from "./Category";
import { Link } from "react-router-dom";

const Carousel = () => {
  const { data, fetchAllProducts } = getData();

  useEffect(() => {
    fetchAllProducts();
  }, []);

  if (!data || data.length === 0) {
    return <p className="text-center">Loading...</p>;
  }

  return (
    <div>
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
        navigation={true}
      >
        {data.slice(0, 7).map((item, index) => (
          <SwiperSlide key={index}>
            <div className="bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e]">
              <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-10 px-6 py-16 md:py-0 md:h-[550px]">

                {/* text */}
                <div className="space-y-6 text-center md:text-left">
                  <h3 className="text-red-500 font-semibold text-sm">
                    Powering Your World with the Best in Electronics
                  </h3>

                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase line-clamp-3 text-white md:max-w-xl">
                    {item.title}
                  </h1>

                  <p className="text-gray-400 line-clamp-3 md:max-w-xl">
                    {item.description}
                  </p>

                  <Link
                    to="/products"
                    className="inline-block bg-gradient-to-r from-red-500 to-purple-500 text-white px-5 py-2 rounded-md hover:scale-105 transition"
                  >
                    Shop Now
                  </Link>
                </div>

                {/* image */}
                <div className="flex justify-center">
                  <img
                    src={item.images?.[0] || item.thumbnail || item.image}
                    alt={item.title}
                    className="rounded-full w-56 sm:w-64 md:w-80 lg:w-96 hover:scale-105 transition bg-gradient-to-b from-white shadow-[0_10px_30px_rgba(255,0,0,0.4)]"
                  />
                </div>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <Category />
    </div>
  );
};

export default Carousel;