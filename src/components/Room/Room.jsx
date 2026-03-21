import React from 'react'
import RoomCard from './RoomCard'
import { roomsData } from '../../constant'


const Room = () => {
  return (
    <section id="rooms" className="py-16 px-6 bg-[#f5f0e8]">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-[#1e2d45] mb-3">Our Rooms</h2>
        <div className="bg-yellow-500 h-1 w-20 mx-auto mb-6"></div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Choose from our selection of comfortable rooms designed for your perfect stay
        </p>
      </div>

      {/* Room Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {roomsData.map((room) => (
          <RoomCard
            key={room.id}
            image={room.image}
            title={room.title}
            capacity={room.capacity}
            desc={room.desc}
            features={room.features}
          />
        ))}
      </div>
    </section>
  )
}

export default Room