import { Link } from "react-router-dom";
import { img } from "../utils/helpers";

const homeInterior = [
  { name: "Soft chairs", from: 19, image: "chair1.jpg" },
  { name: "Sofa & chair", from: 19, image: "sofa.jpg" },
  { name: "Kitchen dishes", from: 19, image: "dishes.jpg" },
  { name: "Smart watches", from: 19, image: "smartwatch.jpg" },
  { name: "Kitchen mixer", from: 100, image: "mixer.jpg" },
  { name: "Blenders", from: 39, image: "blender.jpg" },
  { name: "Home appliance", from: 19, image: "appliance.jpg" },
  { name: "Coffee maker", from: 10, image: "coffee.jpg" },
];

export default function BlockItemsGroup({ interiorProducts }) {
  const getShortTitle = (name) => name?.split(" ")[0];
  return (
    <div className="w-full max-w-[1180px] h-auto md:max-h-[257px] p-0 gap-0 border border-gray-300 rounded mt-4 bg-base-100 flex flex-col md:flex-row">
      <div className="max-w-[280px] md:min-h-[254px] overflow-hidden  flex relative ">
        <img
          className=" hidden md:block transform scale-x-[-1] origin-right-bottom  scale-120 "
          src={img("BlockItemFirst.jpg")}
          alt=""
        />
        <div
          style={{ background: "rgba(255, 232, 186, 0.4)" }}
          className=" hidden md:block w-full h-full absolute z-10 p-5 space-y-2.5 "
        ></div>
        <div className=" w-full md:absolute z-10 md:p-5 space-y-2.5 mt-3 md:mt-0">
          <h1 className="w-full md:w-[130px] text-[20px] font-medium text-black">
            Home and outdoor
          </h1>
          <Link to="/products" className="hidden md:block btn bg-white px-3 p-2 rounded-lg text-center">
            Source now
          </Link>
        </div>
      </div>
      <div className="w-full max-w-[895px] flex md:grid md:grid-cols-[repeat(4,223px)] md:grid-rows-2 overflow-x-auto">
        {interiorProducts?.map((itm, i) => (
          <Link
            to={`/product/${itm.id || i}`}
            key={i}
            className="h-[127px] p-4 leading-10 relative cursor-pointer border-l border-t border-gray-300"
          >
            <h1 className="text-black">{getShortTitle(itm.name)}</h1>
            <div className="leading-tight">
              <p className="w-[97px] text-[13px]">From</p>
              <p className="w-[97px] text-[13px]">USD {itm.from}</p>
            </div>
            <div className="w-[82px] h-[82px]  absolute bottom-0 right-0">
              <img src={img(itm.image)} alt={itm.name} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}