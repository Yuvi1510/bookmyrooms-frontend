import React from "react";

const hero_image =
  "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1800&q=85";

const Carousel = ({
  image = hero_image,
  title = "Discover Your Perfect Stay",
  subtitle = "Explore a wide range of properties and find the ideal accommodation for your next trip.",
  
}) => {
  return (
    // Use mt-10 for spacing; if you want sticky in Home, pass stickyTopClass="sticky top-10 z-0"
    <div className={`mt-17 mx-4 sm:mx-6 md:mx-8 lg:mx-10 xl:mx-12 2xl:mx-14`}>
      <div className="relative isolate w-full h-[320px] sm:h-[420px] md:h-[480px] overflow-hidden rounded-2xl shadow-md">
        {/* Image fills the container without overflowing */}
        <img
          src={image}
          alt="Hero"
          className="absolute inset-0 block w-full h-full object-cover object-center"
        />

        {/* Full-cover semi-transparent scrim — keeps image visible but text readable */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/75 via-black/50 to-black/25" />

        {/* Glass panel overlay */}
        <div className="absolute inset-0 z-20 flex items-center justify-center p-4 sm:p-6">
          <div className="max-w-3xl w-full text-center rounded-xl bg-black/35 backdrop-blur-md border border-white/15 px-6 py-8 sm:px-10 sm:py-10 shadow-lg">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white drop-shadow-sm">
              {title}
            </h1>
            <p className="mt-2 sm:mt-3 text-sm sm:text-base md:text-lg text-white/90 max-w-2xl mx-auto">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carousel;