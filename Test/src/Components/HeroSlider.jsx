import React, { useState, useEffect } from "react"
import Heroarray from "./Heroarray";

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
 
  return (
   <section className="  pt-60">
    <div className="max-w-7xl  mx-auto min-w-[1074px]">
      {/* Slider Images */}
      {Heroarray.map((item, index) => (
        <div
          key={item.id}
          className={`transition-all duration-700 ${
            index === current ? "opacity-100 block" : "opacity-0 hidden"
          }`}
        >
          <img
            src={item.image}
            alt={`Slide ${item.id}`}
            className="w-full min-h-[500px]  md:h-96 object-cover  rounded-[15px] min-w-[1066px]"

          />
        </div>
      ))}

     
      {/* Dots */}
      <div className="flex justify-start mt-4  gap-2">
        {Heroarray.map((_, idx) => (
          <span
            key={idx}
            className={`h-3 w-3 active:w-5  rounded-full cursor-pointer ${
              idx === current ? "bg-[#7100B7] " : "bg-gray-400"
            }`}
            onClick={() => setCurrent(idx)}
          />
        ))}
      </div>
    </div>
    </section>
  
  );
};

export default HeroSlider;

   

