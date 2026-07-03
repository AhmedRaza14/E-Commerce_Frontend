import React from "react";

import { Link } from "react-router-dom";
import { img } from "../utils/helpers";

export default function SaleSection() {
  const saleItem = [
  { id: 1, name: 'Smart watches', image: 'smartwatch.jpg', discount: -25, category: 'Men blazers' },
  { id: 2, name: 'Laptops',       image: 'laptop.jpg',     discount: -15, category: 'Laptops' },
  { id: 3, name: 'GoPro cameras', image: 'camera.jpg',     discount: -40, category: 'Cameras' },
  { id: 4, name: 'Headphones',    image: 'headphones.jpg', discount: -25, category: 'Headphones' },
  { id: 5, name: 'Canon cameras', image: 'phone1.jpg',     discount: -25, category: 'Canon cameras' },
]



  return (
    <div className="w-full max-w-[1180px] h-auto md:overflow-auto max-h-[400px] flex flex-col md:flex-row justify-between md:justify-normal p-0 gap-0  container border border-gray-300 rounded mt-7 bg-base-100">
      <div className="w-full md:max-w-[285px] py-5 sm:p-5 space-y-5 flex md:flex-col justify-around sm:justify-between md:justify-normal">
        <div className="leading-[12px]">
          <h1 className="font-semibold text-[20px] leading-[28px] tracking-[-0.2px]">
            Deals and offers
          </h1>
          <p className="text-gray-400">Hygiene equipments</p>
        </div>
        <div className="flex gap-1">
            {["04", "13", "34", "56"].map((n, i) => (
              <span key={i} className="bg-gray-800 text-white text-xs rounded px-1.5 py-1">{n}</span>
            ))}
          </div>
      </div>
      <div className="w-full max-w-[895px] h-auto flex items-center overflow-auto">
        {saleItem.map((itm, i) => (
          <div
            key={i}
            className="flex flex-col items-center w-[179px] cursor-pointer border-l border-t border-gray-300 h-[235px] gap-2"
          >
            <div className="w-[140px] h-[140px] ">
              <img className="object-fill" src={img(itm.image)} alt={itm.name} />
            </div>
            <div>
              <p className="text-[15px]">{itm.name}</p>
            </div>
            <div
              style={{ backgroundColor: "rgba(255, 227, 227, 1)" }}
              className="w-[61px] h-[28px] rounded-2xl flex items-center justify-center text-red-600"
            >
              {itm.discount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
