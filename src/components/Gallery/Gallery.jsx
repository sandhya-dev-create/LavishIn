import React from 'react'
import { galleryData } from '../../constant'

const Gallery = () => {
  return (
    <section id="gallery" className="py-16 px-6">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-[#1e2d45] mb-3">
          Photo <span className="text-yellow-500">Gallery</span>
        </h2>
        <div className="bg-yellow-500 h-1 w-20 mx-auto mb-6"></div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Take a look at our beautiful spaces and modern facilities.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleryData.map((item) => (
          <div key={item.id} className="relative group rounded-2xl overflow-hidden cursor-pointer">
            
            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-[260px] object-cover group-hover:scale-105 transition-all duration-500"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-all duration-300"></div>

            {/* Category badge */}
            <div className="absolute top-4 left-4">
              <span className="bg-yellow-500 text-[#1e2d45] text-xs font-bold px-3 py-1 rounded-full">
                {item.category}
              </span>
            </div>

            {/* Title at bottom */}
            <div className="absolute bottom-4 left-4">
              <h3 className="text-white font-bold text-lg">{item.title}</h3>
            </div>

          </div>
        ))}
      </div>
    </section>
  )
}

export default Gallery