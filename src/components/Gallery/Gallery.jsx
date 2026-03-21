import React from 'react'
import { galleryData } from '../../constant'



const Gallery = () => {
  return (
  <section id="gallery" className="py-16 px-6">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-[#1e2d45] mb-3">Gallery</h2>
        <div className="bg-yellow-500 h-1 w-20 mx-auto mb-6"></div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Take a visual tour of our beautiful hotel and facilities
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-3 gap-4">
        
        

        {/* 4 small images - right side */}
        {galleryData.map((item) => (
          <div key={item.id}>
            <img
              src={item.image}
              alt={item.alt}
              className="w-full h-[300px] object-cover rounded-2xl"
            />
          </div>
        ))}

      </div>
    </section>
  )
}

export default Gallery