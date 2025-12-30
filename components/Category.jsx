"use client";

import { categories } from "../data/Data";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const Category = () => {
  return (
    <section className="w-full py-16 bg-gradient-to-b from-slate-950 to-slate-900">
      
      {/* TITLE */}
      <h1 className="text-3xl md:text-4xl font-extrabold text-center text-black mb-10">
        Categories
      </h1>

      <Swiper
        modules={[Autoplay]}
        slidesPerView={1}
        spaceBetween={24}
        loop
        speed={5000}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
          pauseOnMouseEnter: true, // ✅ ONLY THIS
        }}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
        className="px-6"
      >
        {categories.map((item, index) => {
          const Icon = item.icon;

          return (
            <SwiperSlide key={index}>
              <div
                className="group relative h-44 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-[1px] transition-all duration-300 hover:scale-105"
              >
                <div className="h-full w-full rounded-2xl bg-slate-900 flex flex-col items-center justify-center gap-4 cursor-pointer">

                  {/* Icon */}
                  <div className="p-4 rounded-xl bg-white/10 group-hover:bg-white/20 transition-all duration-300 group-hover:rotate-6">
                    {Icon && (
                      <Icon
                        size={36}
                        className="text-white group-hover:text-pink-400 transition-colors"
                      />
                    )}
                  </div>

                  {/* Text */}
                  <p className="text-sm font-semibold text-white tracking-widest uppercase">
                    {item.name}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
};

export default Category;
