// About imports
import { MdLocationOn, MdPeople } from "react-icons/md";
import { PiMedalLight } from "react-icons/pi";
import { IoMdStarOutline } from "react-icons/io";

// Amenities imports
import { IoWifi } from "react-icons/io5";
import { MdPool, MdAir } from "react-icons/md";
import { FaRegClock } from "react-icons/fa6";
import { FaCarSide } from "react-icons/fa";
import { PiTShirtLight } from "react-icons/pi";
import { FiTv } from "react-icons/fi";
import { IoIosRestaurant } from "react-icons/io";
import { IoRestaurant } from "react-icons/io5";

// Location imports
import { FiPhone } from "react-icons/fi";
import { MdOutlineEmail } from "react-icons/md";

// room imports
import room from './assets/Room_images/room.jpg'
import image from './assets/Room_images/image.png'

// gallry imports
import image1 from './assets/Gallery_images/image1.png'
import image2 from './assets/Gallery_images/image2.png'
import image3 from './assets/Gallery_images/image3.png'


//About Data
export const aboutData = [
  {
    id: 1,
    icon: <MdLocationOn />,
    title: "Prime Location",
    desc: "Central Tirora location with easy accessibility",
  },
  {
    id: 2,
    icon: <PiMedalLight />,
    title: "Quality Service",
    desc: "Dedicated staff ensuring comfort and satisfaction",
  },
  {
    id: 3,
    icon: <MdPeople />,
    title: "Family Friendly",
    desc: "Perfect for families and business travelers",
  },
  {
    id: 4,
    icon: <IoMdStarOutline />,
    title: "3-Star Comfort",
    desc: "Affordable luxury with premium amenities",
  },
];


// Room Data
export const roomsData = [
  {
    id: 1,
    image: room,
    title: "Executive Room",
    capacity: "2 Adults",
    desc: "Spacious room with modern amenities, perfect for business travelers and couples seeking comfort and style.",
    features:  [
      { label: "Multiple Beds", icon: <MdPeople /> },
      { label: "Free Wi-Fi", icon: <IoWifi />},
      { label: "AC", icon: <MdAir /> },
      { label: "Smart TV", icon: <FiTv /> },
    ]
  },
  {
    id: 2,
    image: image,
    title: "Family Suite",
    capacity: "4-5 People",
    desc: "Generous suite designed for families with multiple beds and extra space for a comfortable group stay.",
    features:  [
      { label: "Multiple Beds", icon: <MdPeople /> },
      { label: "Free Wi-Fi", icon: <IoWifi />},
      { label: "AC", icon: <MdAir /> },
      { label: "Smart TV", icon: <FiTv /> },
    ]
  },
]





// Amenities Data
export const amenitiesData = [
  {
    id: 1,
    icon: <IoWifi />,
    title: "Free Wi-Fi",
    desc: "High-speed internet throughout the hotel",
  },
  {
    id: 2,
    icon: <MdPool />,
    title: "Indoor Swimming Pool",
    desc: "Relax and refresh in our indoor pool",
  },
  {
    id: 3,
    icon: <FaRegClock />,
    title: "24/7 Room Service",
    desc: "Round-the-clock service at your convenience",
  },
  {
    id: 4,
    icon: <MdAir />,
    title: "Air Conditioning",
    desc: "Climate controlled rooms for comfort",
  },
  {
    id: 5,
    icon: <FaCarSide />,
    title: "Parking",
    desc: "Secure parking space for your vehicle",
  },
  {
    id: 6,
    icon: <PiTShirtLight />,
    title: "Laundry Service",
    desc: "Professional laundry and dry cleaning",
  },
  {
    id: 7,
    icon: <IoRestaurant />,
    title: "In-House Restaurant",
    desc: "Delicious meals prepared by expert chefs",
  },
  {
    id: 8,
    icon: <FiTv />,
    title: "Smart TV",
    desc: "Entertainment with premium channels",
  },
];

export const galleryData = [
  { id: 1, image: image1, alt: "Hotel exterior" },
  { id: 2, image: image2, alt: "Room" },
  { id: 3, image: image3, alt: "Rooms " },
  
  
]



// Location Data

export const locationData = [
  {
    id: 1,
    icon: <MdLocationOn />,
    title: "Address",
    desc: ["Sahkar Nagar, Opposite Union Bank", "Tumsar Road, Tirora", "District Gondia, Maharashtra"],
  },
  {
    id: 2,
    icon: <FiPhone/>,
    title: "Phone",
    desc: ["+91 94228 30967", "Available 24/7"],
    href : "tel:+91 94228 30967 "
  },
  {
       id : 3, icon : < MdOutlineEmail />
, title : "Email",
      desc : ["info@hotelsahyog.com", "Quick response"],
       href: "mailto:info@hotelsahyog.com"
    },
];
