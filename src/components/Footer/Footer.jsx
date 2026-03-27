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
            <p className="text-lg font-bold">Hotel Lavish Inn</p>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Modern hotel near Gondia Railway Station with rooftop restaurant, executive rooms and 24/7 room service. Rated 4.1/5 by our guests.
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
              <p className="text-gray-400 text-sm">APMC Road, Opposite Indian Overseas Bank, Sindhi Colony, Gondia, Maharashtra 441601</p>
            </div>
            <div className="flex items-center gap-3">
              <FiPhone className="text-yellow-400 text-xl shrink-0" />
              <a href="tel:+919422830967" className="text-gray-400 text-sm hover:text-yellow-400 transition-all">
                +91 93736 89175
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MdOutlineEmail className="text-yellow-400 text-xl shrink-0" />
              <a href="mailto:info@hotelsahyog.com" className="text-gray-400 text-sm hover:text-yellow-400 transition-all">
               info@hotellavishinn.com
              </a>
            </div>
          </div>
        </div>

        {/* Column 4 - Follow Us */}
        <div>
          <h3 className="font-bold text-lg mb-6">Follow Us</h3>
          <div className="flex gap-4 mb-4">
            <a href="https://www.facebook.com/hotellavishinn/" className="bg-[#2a3f5f] p-3 rounded-xl hover:bg-yellow-400 hover:text-[#1e2d45] transition-all duration-300">
              <FaFacebook />
            </a>
            <a href="https://www.instagram.com/hotellavishinn_gondia/" className="bg-[#2a3f5f] p-3 rounded-xl hover:bg-yellow-400 hover:text-[#1e2d45] transition-all duration-300">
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
         © 2026 Hotel Lavish Inn. All rights reserved. | Designed with care for your comfort
        </p>
      </div>

    </footer>
  )
}

export default Footer