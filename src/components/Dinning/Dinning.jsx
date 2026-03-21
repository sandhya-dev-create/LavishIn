import React from 'react'
import food1 from '../../assets/Dinning_images/food1.jpg'
import food2 from '../../assets/Dinning_images/food2.jpg'
import food3 from '../../assets/Dinning_images/food3.jpg'

const features = [
  "Authentic Indian cuisine",
  "Continental dishes",
  "Fresh ingredients daily",
  "Room service available 24/7"
]

const Dinning = () => {
  return (
    <section id="dining" className="py-16 px-6 bg-[#f5f0e8]">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-[#1e2d45] mb-3">Dining Experience</h2>
        <div className="bg-yellow-500 h-1 w-20 mx-auto mb-6"></div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Savor authentic Indian and continental cuisine prepared with fresh ingredients by our expert chefs
        </p>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

        {/* Left - Info Card */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h3 className="text-[#1e2d45] font-bold text-xl mb-4">In-House Restaurant</h3>
          <p className="text-gray-500 text-sm mb-6">
            Our in-house restaurant offers a delightful culinary journey with a wide variety of dishes. 
            From traditional Indian cuisine to popular continental favorites, every meal is crafted 
            with care and attention to quality.
          </p>
          <ul className="flex flex-col gap-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-3 text-gray-600 text-sm">
                <span className="text-yellow-500 text-xl">●</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Right - Images */}
        <div className="grid grid-cols-2 gap-4">
          {/* Large image top */}
          <div className="col-span-2">
            <img src={food1} alt="food" className="w-full h-[280px] object-cover rounded-2xl" />
          </div>
          {/* Two small images bottom */}
          <img src={food2} alt="food" className="w-full h-[180px] object-cover rounded-2xl" />
          <img src={food3} alt="food" className="w-full h-[180px] object-cover rounded-2xl" />
        </div>

      </div>
    </section>
  )
}

export default Dinning