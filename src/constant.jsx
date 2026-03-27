// About imports
import { MdLocationOn, MdPeople } from "react-icons/md";
import { PiMedalLight } from "react-icons/pi";
import { IoMdStarOutline } from "react-icons/io";

// Amenities imports
import { IoWifi } from "react-icons/io5";
import { MdOutlineStarOutline, MdAir } from "react-icons/md";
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
import room1 from './assets/Room_images/room1.jpg'
import family from './assets/Room_images/family.jpg'


// gallry imports
import galleryImg1 from './assets/Gallery_images/galleryImg1.png'
import galleryImg2 from './assets/Gallery_images/galleryImg2.png'
import galleryImg3 from './assets/Gallery_images/galleryImg3.png'
import galleryImg4 from './assets/Gallery_images/galleryImg4.png'
import galleryImg5 from './assets/Gallery_images/galleryImg5.png'
import galleryImg6 from './assets/Gallery_images/galleryImg6.png'


//About Data
export const aboutData = [
  {
    id: 1,
    icon: <MdLocationOn />,
    title: "Prime Location",
    desc: "Located on APMC Road near the railway station with easy access to the city.",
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
    image: room1,
    title: "Executive Room",
    capacity: "2 Guests",
    desc: "Stylish and comfortable room with modern amenities perfect for business travelers.",
    tags: ["King Bed", "Free Wi-Fi", "Work Desk"],
  },
  {
    id: 2,
    image: galleryImg5,
    title: "Deluxe Room",
    capacity: "2 Guests",
    desc: "Spacious room with premium furnishings and a luxurious ambiance for a relaxing stay.",
    tags: ["Queen Bed", "Mini Bar", "City View"],
  },
  {
    id: 3,
    image: family,
    title: "Family Room",
    capacity: "4 Guests",
    desc: "Large comfortable room designed for families with extra space and multiple beds.",
    tags: ["Twin Beds", "Extra Space", "Family Friendly"],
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
    icon: <MdOutlineStarOutline />,
    title: "Exective Room",
    desc: "Modern interiors with premium furnishings for a luxurious stay",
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
  { id: 1, image: galleryImg1, category: "Rooptop", title: "Roof Top" },
  { id: 2, image: galleryImg2, category: "Rooms", title: "Hotel Exterior" },
  { id: 3, image: galleryImg3, category: "Dining", title: "Restaurant" },
  { id: 4, image: galleryImg4, category: "Lobby", title: "Hotel Lobby" },
  { id: 5, image: galleryImg5, category: "Rooms", title: "Deluxe Room" },
  { id: 6, image: galleryImg6, category: "Reception", title: "Reception" },
]



// Location Data

export const locationData = [
  {
    id: 1,
    icon: <MdLocationOn />,
    title: "Address",
    desc: ["APMC Road, Opposite Indian Overseas Bank,",
      "Sindhi Colony, Gondia,",
      "Maharashtra 441601"],
  },
  {
    id: 2,
    icon: <FiPhone/>,
    title: "Phone",
    desc: ["+91 93736 89175", "+91 90213 47633"],
    href : "tel:+919373689175 "
  },
  {
       id : 3, icon : < MdOutlineEmail />
, title : "Email",
      desc :  ["info@hotellavishinn.com", "Quick response"],
       href: "mailto:info@hotellavishinn.com"
    },
];
