import React from 'react'
import { aboutData } from '../../constant'
import AboutCard from './AboutCard'

const About = () => {
    return (
        <div className='py-16 px-6 text-center'>
            <h1 className='text-4xl font-medium mb-4 text-[#1e2d45]'>About Hotel Sahyog</h1>
            <div className='bg-yellow-500 h-1 w-20 mx-auto mb-10'>

            </div>
            <p className='mx-auto max-w-2xl mb-14 text-lg text-gray-600 '>Located in the heart of Sahkar Nagar, Tirora, Hotel Sahyog offers a perfect blend of comfort, cleanliness, and hospitality. Conveniently situated near Union Bank on Tumsar Road, we provide easy access to the city while maintaining a peaceful ambiance for our guests.</p>
            {/* yellow line */}
            
            {/*  */}
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl gap-8 mx-auto'>
                {aboutData.map((card) => (
                    <AboutCard key={card.id} icon={card.icon} title={card.title} desc={card.desc} />
                ))}
            </div>
        </div>
    )
}

export default About