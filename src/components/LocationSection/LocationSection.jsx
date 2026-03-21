import React from 'react'

import { locationData } from '../../constant'
import LocationCard from './LocationCard'

const LocationSection = () => {
  return (
    <div className='py-16 px-6 '>
         <h1 className="text-4xl font-medium mb-4 text-[#1e2d45] text-center ">
       Our Location
      </h1>
      <div className='bg-yellow-500 h-1 w-20 mx-auto mb-10'></div>
       
      <p className="mx-auto max-w-2xl mb-14 text-lg text-gray-600 ">
        Enjoy a wide range of facilities designed for your comfort and
        convenience
      </p>
     
      
      <div className='grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto'>
        {locationData.map((item) => (
          <LocationCard key={item.id} 
          icon={item.icon} 
          title={item.title} 
          desc={item.desc}
          href={item.href}
          />
        ))}

      </div>
      <div className='max-w-6xl mx-auto mt-8 overflow-hidden rounded-2xl shadow-lg'>
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4267.018814528721!2d79.92868483848505!3d21.40345875638621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2b052675635c23%3A0x7324b503af6aa526!2sCAPITAL%20O41969%20Sahyog%20Hotel!5e0!3m2!1sen!2sin!4v1773850277026!5m2!1sen!2sin" width="100%" height="450" style={{border:0}} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>





      </div>
    </div>
  )
}

export default LocationSection