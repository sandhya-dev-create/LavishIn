import React from "react";
import room from "../../assets/Heroimage/room.jpg";
const Hero = () => {
  return (
    <section id="home">
    <div className="relative">
      {/* Image div*/}
      <div
        style={{ backgroundImage: `url(${room})` }}
        className="bg-cover bg-center w-full h-[650px]">
      </div>
      {/*  */}
      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center pb-10">
        <div>
          {" "}
          {/* paragraph*/}
          <p className="text-[#1e3a5f] bg-yellow-500 inline-block px-4 py-2 rounded-full mb-8">
            3-Star Family-Friendly Hotel
          </p>
          <h1 className="text-white text-3xl md:text-4xl lg:text-5xl md:text-5xl font-medium mb-8 max-w-4xl mx-auto">
           Experience Comfort and Style at Hotel Lavish Inn,
            <span className="">Gondia</span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-200 mb-10 ">
            Affordable Luxury for Families and Business Travelers
          </p>
        </div>
        <div className="flex gap-6">
          {/* buttons */}
         <a href="#contact">
           <button className="text-[#1e3a5f] bg-yellow-500  hover:bg-[#c4a137] px-8 py-4 rounded-xl font-medium transition-all duration-300 cursor-pointer">
            Book Your Stay
          </button>
         </a>
          <a href="#rooms">
            <button className="border-2 border-white text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm  px-8 py-4 rounded-xl font-medium transition-all duration-300 cursor-pointer">
            View Rooms
          </button>
          </a>
        </div>
      </div>
    </div>
    </section>
  );
};

export default Hero;
