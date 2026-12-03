import Image from "next/image";
import React from "react";

const OfferCards = () => {
  return (
    <div className="max-w-7xl mx-auto px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pickup Card */}
        <div className="relative overflow-hidden rounded-lg">
          <Image
            src="https://res.cloudinary.com/dcoshkzhp/image/upload/v1766876516/pickup.a1ba2c21d4d480d9de3a_c32zmb.jpg"
            alt="Pickup Made Easy"
            width={600}
            height={400}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Value Bucket Card */}
        <div className="relative overflow-hidden rounded-lg">
          <Image
            src="https://res.cloudinary.com/dcoshkzhp/image/upload/v1766876517/mitaoBhook.22dd9e0f28c298811242_nxqqbd.jpg"
            alt="Value Bucket"
            width={600}
            height={400}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Download App Card */}
        <div className="relative overflow-hidden rounded-lg">
          <Image
            src="https://res.cloudinary.com/dcoshkzhp/image/upload/v1766876533/downloadApp.fb1cf20145aa7fa4225e_st9hpa.png"
            alt="Download KFC App"
            width={600}
            height={400}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Explore Menu Card */}
        <div className="bg-white rounded-lg p-8 flex flex-col justify-between shadow-md">
          <div className="flex items-center justify-center mb-6">
            <Image
              src="https://res.cloudinary.com/dcoshkzhp/image/upload/v1766877311/explore_new.dd614d3889384f4db081_uyar0v.jpg"
              alt="Explore Menu"
              width={280}
              height={200}
              className="object-contain"
            />
          </div>
          
          <div className="space-y-6">
            <p className="text-gray-800 font-semibold text-base leading-relaxed text-center">
              Adding 11 herbs and spices, Explore our menu and add items to your cart.
            </p>
            
            <button className="w-full bg-[#E4002B] hover:bg-red-700 text-white font-bold py-3 px-6 rounded-md uppercase text-sm transition-colors duration-200 cursor-pointer">
              Explore Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferCards;