import { Link } from "react-router-dom";
import { img } from "../utils/helpers";

const homeInterior = [
  { id: 12, name: "Soft chairs", from: 19, price: 19, image: "chair1.jpg" },
  { id: 13, name: "Sofa & chair", from: 19, price: 19, image: "sofa.jpg" },
  { id: 14, name: "Kitchen dishes", from: 19, price: 19, image: "dishes.jpg" },
  { id: 15, name: "Smart watches", from: 19, price: 19, image: "smartwatch.jpg" },
  { id: 16, name: "Kitchen mixer", from: 100, price: 100, image: "mixer.jpg" },
  { id: 17, name: "Blenders", from: 39, price: 39, image: "blender.jpg" },
  { id: 18, name: "Home appliance", from: 19, price: 19, image: "appliance.jpg" },
  { id: 19, name: "Coffee maker", from: 10, price: 10, image: "coffee.jpg" },
];

export default function BlockItemsGroup({ interiorProducts }) {
  const getShortTitle = (name) => name?.split(" ")[0];
  const itemsToDisplay = ((interiorProducts && interiorProducts.length > 0) ? interiorProducts : homeInterior).slice(0, 8);

  return (
    <div className="w-full max-w-[1180px] h-auto md:max-h-[257px] p-0 gap-0 border border-gray-300 rounded mt-4 bg-base-100 flex flex-col md:flex-row overflow-hidden">
      {/* Left Banner */}
      <div className="max-w-[280px] md:min-h-[254px] overflow-hidden flex relative flex-shrink-0">
        <img
          className="hidden md:block transform scale-x-[-1] origin-right-bottom scale-120 object-cover w-full h-full"
          src={img("BlockItemFirst.jpg")}
          alt=""
        />
        <div
          style={{ background: "rgba(255, 232, 186, 0.4)" }}
          className="hidden md:block w-full h-full absolute z-10 p-5 space-y-2.5"
        ></div>
        <div className="w-full md:absolute z-10 p-4 md:p-5 space-y-2 flex md:flex-col justify-between items-center md:items-start">
          <h1 className="w-full md:w-[130px] text-[18px] md:text-[20px] font-medium text-black leading-snug">
            Home and outdoor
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