import React from 'react'

const variants = {
  default: {
    card : "bg-[#f5f0e8] rounded-2xl p-8  flex flex-col items-center",
    icon: "bg-[#1e3a5f] text-[#d4af37] text-3xl p-4 rounded-full mb-4",
    title: "text-[#1e2d45] font-medium text-lg mb-2 text-[#1e2d45]",
    des : "text-gray-500 mb-2"
  },
  amenities: {
     card : "bg-[#f5f0e8] rounded-2xl p-8  flex flex-col flex-start flex-1 text-left hover:shadow-lg transition all duration-300 group",
    icon: "text-[#1e3a5f] text-4xl mb-2 group-hover:text-[#d4af37] transition-all duration-300",
    title: "text-[#1e2d45] text-xl font-medium mb-3",
    des : "text-gray-500 mb-2 leading-relaxed text-sm "
   
  } 
}


const AboutCard = ({icon, title, desc, variant="default" }) => {
      const style = variants[variant]
  return (
    <div className={style.card}>
        <div className={style.icon}>
            {icon}
        </div>
        <h3 className={style.title}>{title}</h3>
        <p className={style.des}>{desc}</p>
    </div>
  )
}

export default AboutCard