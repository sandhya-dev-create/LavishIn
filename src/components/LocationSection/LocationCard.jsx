import React from 'react'
import { locationData } from '../../constant'

const LocationCard = ({icon, title , desc, href}) => {
  return (
    <div className='bg-[#f5f0e8] rounded-2xl px-5 py-6  flex flex-row items-start gap-4 w-full min-h-[140px]'>
        <div className='bg-[#1e3a5f] text-[#d4af37] text-2xl  p-3 rounded-xl shrink-0'>
            {icon}
        </div>
        <div>
            <h3 className='text-[#1e2d45] font-semibold mb-2'>{title}</h3>
            {desc.map((line, index) => (
              href && index === 0 ? 
             ( <a key={index} href={href} 
              target="_blank"
  rel="noopener noreferrer"   className='text-gray-500'>{line} </a>
            ) : (<p key={index} className='text-gray-500 mt-1'>{line}</p>
            )
            ))}
          
        </div>
    </div>
  )
}

export default LocationCard