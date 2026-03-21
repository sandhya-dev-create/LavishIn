import React from 'react'
import { MdPeople } from "react-icons/md"

const RoomCard = ({ image, title, capacity, desc, features }) => {
  return (
   <div className="bg-white rounded-2xl overflow-hidden shadow-md">
      {/* Image */}
      <img src={image} alt={title} className="w-full h-[280px] object-cover" />

      {/* Content */}
      <div className="p-6">
        {/* Title and capacity */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[#1e2d45] font-bold text-xl">{title}</h3>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <MdPeople className="text-yellow-500" />
            <span>{capacity}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-500 text-sm mb-4">{desc}</p>

        {/* Features grid */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2 text-gray-500 text-sm">
              <span className="text-yellow-500 shrink-0">{feature.icon}</span>
              <span>{feature.label}</span>
            </div>
          ))}
        </div>

        {/* Book Now button */}
        <button className="w-full bg-[#1e2d45] text-white py-3 rounded-xl font-medium hover:bg-[#2a3f5f] transition-all duration-300">
          Book Now
        </button>
      </div>
    </div>
  
  )
}

export default RoomCard