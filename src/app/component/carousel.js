"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Slider() {
  const heroes = [
    {
      mobileImage: "/images/nike-just-do-it-mobile.png",
      desktopImage: "/images/nike-just-do-it.png",
      path: "#",
      heading: "Show them who you are",
      text: "When your rival is at the door, who will you become? NFL Nike Rivalries are here.",
    },

    {
      mobileImage: "/images/nike-just-do-it-mobile-1.jpg",
      desktopImage: "/images/nike-just-do-it-1.png",
      path: "#",
      heading: "Styled like a pro",
      text: "Get rest-of-season ready in Ronald Acu&ntilde;a Jr.'s off-field picks.",
    },

    {
      mobileImage: "/images/nike-just-do-it-mobile-2.jpg",
      desktopImage: "/images/nike-just-do-it-2.png",
      path: "#",
      heading: "Nike 24.7 Collection",
      text: "All-Day Comfort, Effortless Style.",
    },
  ];

  return (
    <Swiper
      modules={[Autoplay, Navigation, Pagination]}
      autoplay={{ delay: 3000 }}
      loop
      pagination
      navigation={{
        nextEl: ".nextBtn",
        prevEl: ".prevBtn",
      }}
      className="relative"
    >
      {heroes.map((hero, id) => (
        <SwiperSlide key={id}>
          <div
            className="w-full h-150 bg-no-repeat bg-cover bg-top"
            style={{ backgroundImage: `url(${hero.desktopImage})` }}
          >
            <a href={hero.path} className="cursor-pointer">
              <div className="flex flex-col flex-wrap justify-center sm:pt-70 px-10 h-[100%] gap-4 text-white bg-black/30 items-center text-center">
                <p className="text-4xl lg:text-6xl font-extrabold uppercase tracking-tighter">
                  {hero.heading}
                </p>
                <p>{hero.text}</p>
                <button className="bg-white hover:bg-gray-300 text-black px-4 py-2 rounded-full font-semibold cursor-pointer transition">
                  Shop
                </button>
              </div>
            </a>
          </div>
        </SwiperSlide>
      ))}

      <div className="flex gap-2 absolute rounded-full right-6 bottom-6 z-50">
        <button className="p-2 rounded-full cursor-pointer border-4 border-white/50">
          <img src="/icons/icons8-pause-30.png" className="w-4" />
        </button>
        <button className="prevBtn hidden sm:block bg-gray-300 hover:bg-white p-3 rounded-full cursor-pointer transition">
          <img src="/icons/icons8-back-50.png" className="w-4" />
        </button>
        <button className="nextBtn hidden sm:block bg-gray-300 hover:bg-white p-3 rounded-full cursor-pointer transition">
          <img src="/icons/icons8-forward-50.png" className="w-4" />
        </button>
      </div>
    </Swiper>
  );
}
