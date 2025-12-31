import React from 'react';

const Bannerprompt = () => {
  return (
    <div className="relative w-full  h-[300px] md:h-[400px] overflow-hidden  shadow-lg ">
      {/* Background Image */}
      <img
        src="/src/assets/cityhotel.jpg"
        alt="City hotel"
        className="absolute z-0 top-0 w-full h-full object-cover"
      />

      {/* Gradient Overlay */}
<div className="absolute h-full inset-0 bg-gradient-to-r from-[#60a5fab5] via-[#93c5fd60] to-transparent backdrop-blur-sm"></div>

      {/* Text Content */}
      <div className="absolute w-full p-10 md:p-0 text-center  z-10 flex flex-col  items-center justify-center h-full  text-white space-y-3">
        <h1 className="text-3xl md:text-5xl font-extrabold drop-shadow-lg">
          Contact Us
        </h1>
        <p className="max-w-xl text-lg md:text-xl text-gray-200 leading-relaxed">
          We’d love to hear from you! Whether you have questions about bookings,
          partnership opportunities, or our services, our team is here to help
          you 24/7.
        </p>

        <button className="mt-4 px-6 py-3 bg-gradient-to-r from-[#d72050] to-[#403f3f] rounded-full font-semibold shadow-md hover:scale-105 transition-transform duration-300">
          Get in Touch
        </button>
      </div>
    </div>
  );
};

export default Bannerprompt;
