import React from "react";
import { Link } from "react-router-dom";
import { img } from "../utils/helpers";

export const electronicsCategories = [
  { id: 20, name: 'Smart watches', price: 19, from: 19, image: 'smartwatch.jpg' },
  { id: 21, name: 'Cameras',       price: 89, from: 89, image: 'camera.jpg' },
  { id: 22, name: 'Headphones',    price: 70, from: 70, image: 'headphones.jpg' },
  { id: 23, name: 'Smart watches', price: 90, from: 90, image: 'smartwatch.jpg' },
  { id: 24, name: 'Gaming set',    price: 35, from: 35, image: 'headphones.jpg' },
  { id: 25, name: 'Laptops & PC',  price: 340, from: 340, image: 'laptop.jpg' },
  { id: 26, name: 'Smartphones',   price: 19, from: 19, image: 'phone2.jpg' },
  { id: 27, name: 'Electric kettle', price: 240, from: 240, image: 'kettle.jpg' },
];

export default function BlockItemsGroup2({ techProducts }) {
  const getShortTitle = (name) => name?.split(" ")[0];
  const itemsToDisplay = ((techProducts && techProducts.length > 0) ? techProducts : electronicsCategories).slice(0, 8);

  return (
    <div className="w-full max-w-[1180px] h-auto md:max-h-[257px] p-0 gap-0 border border-gray-300 rounded mt-4 bg-base-100 flex flex-col md:flex-row overflow-hidden">
      {/* Left Banner */}
      <div className="max-w-[280px] md:min-h-[254px] overflow-hidden flex relative flex-shrink-0">
        <img
          className="hidden md:block transform scale-x-[-1] origin-right-bottom w-full scale-120 object-cover"
          src={img("Esection.png")}
          alt=""
        />
        <div
          style={{ background: "rgba(255, 232, 186, 0.4)" }}
          className="hidden md:block w-full h-full absolute z-10 p-5 space-y-2.5"
        ></div>
        <div className="w-full md:absolute z-10 p-4 md:p-5 space-y-2 flex md:flex-col justify-between items-center md:items-start">
          <h1 className="w-full md:w-[130px] text-[18px] md:text-[20px] font-medium text-black leading-snug">
            Consumer electronics and gadgets
          </h1>
          <Link to="/products" className="btn bg-white px-3 py-1.5 md:py-2 rounded-lg text-center text-xs md:text-sm font-medium hover:bg-gray-100 transition whitespace-nowrap">
            Source now
          </Link>
        </div>
      </div>

      {/* Items Container with Horizontal Scroll on Mobile (Same as SalesSection) */}
      <div className="w-full max-w-[895px] flex flex-row md:grid md:grid-cols-[repeat(4,223px)] md:grid-rows-2 overflow-x-auto scrollbar-hide">
        {itemsToDisplay?.map((itm, i) => (
          <Link
            to={`/products/${itm.id || i + 1}`}
            key={itm.id || i}
            className="w-[170px] sm:w-[180px] md:w-auto h-[127px] p-3.5 relative flex-shrink-0 cursor-pointer border-l border-t border-gray-300 bg-white hover:bg-bg-light transition-colors overflow-hidden"
          >
            <h1 className="text-black font-normal text-sm leading-tight line-clamp-1 pr-10">{getShortTitle(itm.name)}</h1>
            <div className="leading-tight mt-1">
              <p className="text-[13px] text-gray-500">From</p>
              <p className="text-[13px] text-gray-500 font-normal">USD {itm.price || itm.from}</p>
            </div>
            <div className="w-[70px] h-[70px] sm:w-[75px] sm:h-[75px] absolute bottom-1 right-1 flex items-center justify-center overflow-hidden">
              <img className="object-contain w-full h-full p-1" src={img(itm.image)} alt={itm.name} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
