import React, { useState } from 'react'
import { FiPhone } from 'react-icons/fi'

const Booking = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    roomType: 'Executive Room',
    checkIn: '',
    checkOut: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    const message = `Booking Request:
Name: ${formData.fullName}
Phone: ${formData.phone}
Email: ${formData.email}
Room: ${formData.roomType}
Check-in: ${formData.checkIn}
Check-out: ${formData.checkOut}`
    window.open(`https://wa.me/919422830967?text=${encodeURIComponent(message)}`)
  }

  const inputClass = "w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-600 outline-none focus:border-[#1e2d45] transition-all"
  const labelClass = "text-[#1e2d45] font-medium mb-2 block"

  return (
    <section id="booking" className="py-16 px-6 bg-[#f5f0e8] text-center">
      
    <h1 className="text-4xl font-medium mb-4 text-[#1e2d45]">
        Book Your Stay
      </h1>
      <div className="bg-yellow-500 h-1 w-20 mx-auto mb-10"></div>
      <p className="mx-auto max-w-2xl mb-14 text-lg text-gray-600 ">
       Fill out the form below or call us directly to make a reservation
      </p>


      {/* Call Banner */}
      <div className="bg-[#1e2d45] rounded-2xl py-8 px-6 text-center max-w-4xl mx-auto mb-8">
        <div className="flex items-center justify-center gap-2 text-yellow-500 mb-2">
          <FiPhone />
          <span className="text-white font-medium">Call Us For Instant Booking</span>
        </div>
        <a href="tel:+919422830967" className="text-white text-3xl  block mb-2">
          +91 94228 30967
        </a>
        <p className="text-gray-300 text-sm">Available 24/7 for your convenience</p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-2xl p-8 max-w-4xl mx-auto shadow-sm">
        
        {/* Full Name + Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6 text-left">
          <div>
            <label className={labelClass}>Full Name *</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              className={inputClass}
              onChange={handleChange}
            />
          </div>
          <div> 
            <label className={labelClass}>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              placeholder="+91 XXXXX XXXXX"
              className={inputClass}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Email */}
        <div className="mb-6 text-left">
          <label className={labelClass}>Email Address *</label>
          <input
            type="email"
            name="email"
            placeholder="your.email@example.com"
            className={inputClass}
            onChange={handleChange}
          />
        </div>

        {/* Room Type */}
        <div className="mb-6 text-left">
          <label className={labelClass}>Room Type *</label>
          <select name="roomType" className={inputClass} onChange={handleChange}>
            <option>Executive Room</option>
            <option>Family Suite</option>
            <option>Standard Room</option>
          </select>
        </div>

        {/* Check-in + Check-out */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 text-left">
          <div>
            <label className={labelClass}>Check-in Date *</label>
            <input
              type="date"
              name="checkIn"
              className={inputClass}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className={labelClass}>Check-out Date *</label>
            <input
              type="date"
              name="checkOut"
              className={inputClass}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-yellow-500 text-[#1e2d45] font-medium py-4 rounded-xl hover:bg-yellow-400 transition-all duration-300"
        >
          Submit Booking Request
        </button>

      </div>
    </section>
  )
}

export default Booking