import React from "react";

const Footer = () => {
  return (
    <div className="flex flex-col">
      {/* Newsletter Section */}
      <section
        className="relative bg-cover bg-center bg-no-repeat py-24 px-6 lg:px-20 text-center lg:text-left"
        style={{ backgroundImage: "url(/src/assets/banner.jpg)" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/80 to-[#d72050]/60 backdrop-blur-[2px]" />

        <div className="relative z-10 container mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-xl text-white">
            <p className="text-sm font-semibold text-[#d72050] uppercase tracking-widest mb-2">
              Stay Smart. Stay Linked
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-snug bg-gradient-to-r from-white to-[#d72050] bg-clip-text text-transparent">
              Join the StayLink community
            </h1>
            <p className="mt-3 text-gray-300 text-base">
              Get insider deals, updates, and exclusive travel offers delivered to your inbox.
            </p>
          </div>

          <form className="flex w-full max-w-md bg-white/10 backdrop-blur-md p-2 rounded-2xl shadow-lg border border-white/20">
            <input
              type="email"
              placeholder="Enter your email"
              className="input bg-transparent text-white placeholder-gray-300 border-none focus:outline-none flex-grow"
            />
            <button
              type="submit"
              className="btn bg-gradient-to-r from-[#d72050] to-[#b41c43] border-none text-white rounded-xl hover:scale-105 transition-transform duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-gradient-to-b from-neutral-900 to-black text-gray-400 py-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + Text */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-2xl font-bold text-white tracking-wide">StayLink</span>
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} StayLink — All rights reserved.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            {["facebook-f", "twitter", "instagram", "youtube"].map((icon) => (
              <a
                key={icon}
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#d72050] text-white hover:text-white transition duration-300"
              >
                <i className={`fa-brands fa-${icon}`}></i>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
