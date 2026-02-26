import React from "react";

const ExplorarCard = ({ name, image }) => {
  return (
    <>
    <div className="px-5 bg-[#eee7f2] py-2 rounded-[15px] hover:-translate-y-1 transition-all duration-300 ease-in-out flex flex-col items-center ">
      {/* Render image correctly */}
      <img src={image} alt={name} className="h-15 w-15 object-cover rounded-full mb-3" />
      
      <p className="text-center text-black font-semibold">{name}</p>
    </div>
    </>
  );
};

export default ExplorarCard;
