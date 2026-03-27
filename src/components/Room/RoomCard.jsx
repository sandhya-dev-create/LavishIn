import React from 'react'
import { MdPeople } from 'react-icons/md'
import { FaArrowRight } from 'react-icons/fa'

const RoomCard = ({ image, title, capacity, desc, tags }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm  hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
      
      {/* Image */}
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-[260px] object-cover"
        />

        {/* Capacity badge - top right */}
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full flex items-center gap-2 shadow-md">
          <MdPeople className="text-yellow-500" />
          <span className="text-sm font-medium text-gray-700">{capacity}</span>
        </div>

        {/* Book Now - bottom left */}
        <div className="absolute bottom-4 left-4">
          <a href="#booking">
            <button className="bg-yellow-500 text-[#1e2d45] px-5 py-2 rounded-full font-bold text-sm hover:bg-yellow-400 transition-all ">
              Book Now
            </button>
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-[#1e2d45] font-bold text-xl mb-2">{title}</h3>
        <p className="text-gray-500 text-sm mb-4">{desc}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="border border-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Reserve Button */}
        <a href="#booking">
          <button className="w-full bg-[#1e2d45] text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-[#2a3f5f] transition-all duration-300">
            Reserve Room <FaArrowRight />
          </button>
        </a>
      </div>

    </div>
  )
}

export default RoomCard