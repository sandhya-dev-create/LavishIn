import React, { useState } from "react";
import { FaHotel } from "react-icons/fa6";

import { FiMenu, FiX } from "react-icons/fi";


const Navbar = () => {

  const [activeSection, setActiveSection] = useState("")
   const [isOpen, setIsOpen] = useState(false)

  // menu scroll while click function
  
  const handleItemClick = (sectionId) => {
    setActiveSection(sectionId)
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
    }
  }

  const menuItems = [
    { id: "home", label: "Home" },
    { id: "rooms", label: "Rooms" },
    { id: "amenities", label: "Amenities" },
    { id: "gallery", label: "Gallery" },
   
    { id: "contact", label: "Contact" },
  ];


  return (
    <nav className="sticky top-0 z-50">
    <div className="flex items-center justify-between  py-4 md:px-6 lg:px-10 py-4     bg-white shadow-md">
      {/* logo */}
      <div className="flex items-center justify-between    gap-3">
        <div className="bg-[#1e2d45] text-yellow-400 text-2xl p-3 rounded-xl">
          <FaHotel />
        </div>
        {/* Hotel Name */}
        <div>
          <p className="text-lg font-bold text-gray-700">Hotel Lavish Inn</p>
          <span className="text-xs text-gray-500">Gondia, Maharashtra</span>
        </div>
      </div>
      {/* Menu items */}
    
     {/* Desktop menu */}
        <ul className="hidden md:flex gap-4 lg:gap-8 text-gray-700 font-medium whitespace-nowrap">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button onClick={() => handleItemClick(item.id)} className={activeSection === item.id ? "text-yellow-500 font-bold" : "text-gray-700"}>{item.label}</button>
            </li>
          ))}
        </ul>

{/* Desktop Book Now */}
      <a href="#contact" className="hidden md:block shrink-0 ">
        <button className="bg-yellow-400 px-8 py-3 rounded-2xl">Book Now</button>
      </a>

      {/* Mobile Menu */}
 {/* Mobile Hamburger */}
        <div className="md:hidden">
          {isOpen ? (
            <FiX className="text-3xl text-[#1e2d45] cursor-pointer" onClick={() => setIsOpen(false)} />
          ) : (
            <FiMenu className="text-3xl text-[#1e2d45] cursor-pointer" onClick={() => setIsOpen(true)} />
          )}
        </div>
    </div>

     {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-10 pb-6 shadow-md">
          <ul className="flex flex-col gap-4">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleItemClick(item.id)}
                  className={activeSection === item.id ? "text-yellow-500 font-bold" : "text-gray-700 hover:text-yellow-500 transition-all"}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
<a href="#booking" onClick={() => setIsOpen(false)}>
            <button className="mt-4 w-full bg-yellow-400 py-3 rounded-2xl font-medium">
              Book Now
            </button>
          </a>
        </div>
      )}

    </nav>
  );
};

export default Navbar;
