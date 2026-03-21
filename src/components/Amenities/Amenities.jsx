import React from "react";
import AboutCard from "../About/AboutCard";
import { amenitiesData } from "../../constant";

const Amenities = () => {
  return (
    <section id="amenities">
    <div className="py-16 px-6 text-center">
      <h1 className="text-4xl font-medium mb-4 text-[#1e2d45]">
        Hotel Amenities
      </h1>
      <div className="bg-yellow-500 h-1 w-20 mx-auto mb-10"></div>
      <p className="mx-auto max-w-2xl mb-14 text-lg text-gray-600 ">
        Enjoy a wide range of facilities designed for your comfort and
        convenience
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {amenitiesData.map((item) => (
          <AboutCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            desc={item.desc}
            variant="amenities"
          />
        ))}
      </div>
    </div>
    </section>
  );
};

export default Amenities;
