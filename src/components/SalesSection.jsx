import React from "react";
import { Link } from "react-router-dom";
import { img } from "../utils/helpers";

export default function SaleSection({ products = [] }) {
  // Use discounted products from API, or fallback to first 5 products from API
  const saleItems = products.length > 0
    ? products.slice(0, 5).map((p) => ({
        id: p.id,
        name: p.name,
        image: p.image,
        discount: p.discount ? `${p.discount}%` : '-15%',
      }))
    : []

  if (saleItems.length === 0) return null

  return (
    <div className="w-full max-w-[1180px] h-auto md:overflow-auto max-h-[400px] flex flex-col md:flex-row justify-between md:justify-normal p-0 gap-0 container border border-gray-300 rounded mt-7 bg-base-100">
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
        {saleItems.map((itm) => (
          <Link
            to={`/products/${itm.id}`}
            key={itm.id}
            className="flex flex-col items-center w-[179px] cursor-pointer border-l border-t border-gray-300 h-[235px] gap-2 p-2 hover:bg-bg-light transition-colors"
          >
            <div className="w-[140px] h-[140px] flex items-center justify-center overflow-hidden">
              <img className="object-contain w-full h-full p-2" src={img(itm.image)} alt={itm.name} />
            </div>
            <div>
              <p className="text-[14px] text-center line-clamp-1 font-medium">{itm.name}</p>
            </div>
            <div
              style={{ backgroundColor: "rgba(255, 227, 227, 1)" }}
              className="w-[61px] h-[28px] rounded-2xl flex items-center justify-center text-red-600 text-xs font-semibold"
            >
              {itm.discount}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
