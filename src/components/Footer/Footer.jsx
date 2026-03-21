import React from 'react'
import { FaHotel, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'
import { MdLocationOn, MdOutlineEmail } from 'react-icons/md'
import { FiPhone } from 'react-icons/fi'

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
]

const Footer = () => {
  return (
    <footer className="bg-[#1e2d45] text-white px-10 pt-16 pb-6">
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

        {/* Column 1 - Logo and description */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#2a3f5f] text-yellow-400 text-2xl p-3 rounded-xl">
              <FaHotel />
            </div>
            <p className="text-lg font-bold">Hotel Sahyog</p>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Your trusted destination for comfortable stays in Tirora, Maharashtra. 
            Experience affordable luxury with exceptional service.
          </p>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h3 className="font-bold text-lg mb-6">Quick Links</h3>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((link, index) => (
              <li key={index}>
                <a href={link.href} className="text-gray-400 hover:text-yellow-400 transition-all duration-300 font-medium">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 - Contact Info */}
        <div>
          <h3 className="font-bold text-lg mb-6">Contact Info</h3>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <MdLocationOn className="text-yellow-400 text-xl shrink-0 mt-1" />
              <p className="text-gray-400 text-sm">Sahkar Nagar, Tumsar Road, Tirora, Gondia, Maharashtra</p>
            </div>
            <div className="flex items-center gap-3">
              <FiPhone className="text-yellow-400 text-xl shrink-0" />
              <a href="tel:+919422830967" className="text-gray-400 text-sm hover:text-yellow-400 transition-all">
                +91 94228 30967
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MdOutlineEmail className="text-yellow-400 text-xl shrink-0" />
              <a href="mailto:info@hotelsahyog.com" className="text-gray-400 text-sm hover:text-yellow-400 transition-all">
                info@hotelsahyog.com
              </a>
            </div>
          </div>
        </div>

        {/* Column 4 - Follow Us */}
        <div>
          <h3 className="font-bold text-lg mb-6">Follow Us</h3>
          <div className="flex gap-4 mb-4">
            <a href="https://www.facebook.com/hotelsahyogtirora/" className="bg-[#2a3f5f] p-3 rounded-xl hover:bg-yellow-400 hover:text-[#1e2d45] transition-all duration-300">
              <FaFacebook />
            </a>
            <a href="#" className="bg-[#2a3f5f] p-3 rounded-xl hover:bg-yellow-400 hover:text-[#1e2d45] transition-all duration-300">
              <FaInstagram />
            </a>
            <a href="#" className="bg-[#2a3f5f] p-3 rounded-xl hover:bg-yellow-400 hover:text-[#1e2d45] transition-all duration-300">
              <FaTwitter />
            </a>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Stay connected with us for updates and special offers
          </p>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-[#2a3f5f] pt-6 text-center">
        <p className="text-gray-400 text-sm">
          © 2026 Hotel Sahyog. All rights reserved. | Designed with care for your comfort
        </p>
      </div>

    </footer>
  )
}

export default Footer