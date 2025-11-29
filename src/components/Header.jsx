import React from "react";
import { assets } from "../assets/assets";

const Header = () => {

  const scrollToSpeciality = () => {
    const section = document.getElementById("speciality");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="mt-5 px-6 md:px-10 lg:px-20">
      <div className="bg-[#6C63FF] rounded-xl md:rounded-3xl px-6 md:px-12 py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight">
              Book Online Consultation <br /> With Trusted Doctors
            </h1>

            <div className="flex items-center gap-3 mt-6">
              <img src={assets.group_profiles} alt="People" className="w-28" />
              <p className="text-white text-sm opacity-90 max-w-xs">
                Simply browse through our extensive list of trusted doctors,
                schedule your appointment hassle-free.
              </p>
            </div>

            {/* ✅ Fixed here - comment moved above */}
            <button
              onClick={scrollToSpeciality}
              className="mt-8 bg-white text-gray-700 px-6 py-3 rounded-full shadow-md flex items-center gap-3 hover:scale-105 transition"
            >
              Book appointment
              <img src={assets.arrow_icon} alt="arrow" className="w-5" />
            </button>
          </div>

          <div className="hidden md:block">
            <img src={assets.header_img} alt="Doctors" className="w-full" />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Header;
