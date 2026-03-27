import React from 'react'
import { IoRestaurant } from 'react-icons/io5'
import { MdPeople, MdRoofing } from 'react-icons/md'
import { WiDaySunny } from 'react-icons/wi'
import galleryImg1 from '../../assets/Gallery_images/galleryImg1.png'

const features = [
  {
    id: 1,
    icon: <IoRestaurant />,
    title: "Multi-cuisine dishes",
    desc: "Enjoy a variety of delicious cuisines"
  },
  {
    id: 2,
    icon: <MdRoofing />,
    title: "Rooftop dining",
    desc: "Beautiful ambiance with city views"
  },
  {
    id: 3,
    icon: <MdPeople />,
    title: "Family friendly",
    desc: "Perfect atmosphere for all ages"
  },
]

const Restaurant = () => {
  return (
    <section id="restaurant" className="py-16 px-6 bg-[#0f1923]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          {/* Badge */}
          <div className="flex items-center gap-2 bg-[#1e2d45] text-yellow-500 px-4 py-2 rounded-full w-fit mb-6 text-sm font-medium">
            <IoRestaurant />
            <span>DINING EXPERIENCE</span>
          </div>

          {/* Heading */}
          <h2 className="text-white text-4xl font-bold mb-2">Lavish Inn</h2>
          <h2 className="text-yellow-500 text-4xl font-bold mb-6">Rooftop Restaurant</h2>

          {/* Description */}
          <p className="text-gray-400 mb-8 leading-relaxed">
            Enjoy delicious meals and a relaxing atmosphere at our rooftop restaurant
            known for its quality food and beautiful ambiance.
          </p>

          {/* Feature Cards */}
          <div className="flex flex-col gap-4">
            {features.map((feature) => (
              <div key={feature.id} className="flex items-center gap-4 bg-[#1a2535] p-4 rounded-xl hover:bg-[#243040] transition-all duration-300">
                <div className="bg-yellow-500 text-[#1e2d45] text-xl p-3 rounded-xl shrink-0">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">{feature.title}</h3>
                  <p className="text-gray-400 text-xs">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="absolute top-4 left-4 bg-yellow-500 text-[#1e2d45] px-4 py-3 rounded-xl z-10">
            <p className="font-bold text-sm">Opening Hours</p>
            <p className="text-xs font-medium">7 AM - 11 PM</p>
          </div>
          <img
            src={galleryImg1}
            alt="Restaurant"
            className="w-full h-[480px] object-cover rounded-2xl"
          />
        </div>

      </div>
    </section>
  )
}

export default Restaurant