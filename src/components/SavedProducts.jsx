import { savedProducts } from "../data/cartData";
import { useState } from "react";

// const [saved, setSaved] = useState(savedForLater);
const moveToCart = (item) => {
    setSaved((prev) => prev.filter((s) => s.id !== item.id));
    setItems((prev) => [...prev, { ...item, qty: 1, size: "medium", color: "blue", material: "Plastic", seller: "Artel Market" }]);
  };

const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

export default function SavedProducts() {
  return (
    <div className="bg-white border rounded-lg p-6 mt-8">

      <button
                      onClick={() => {
                        setSaved((prev) => [...prev, item]);
                        remove(item.id);
                      }}
                      className="text-sm text-brand-blue"
                    >
                      Save for later
                    </button>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {savedProducts.map((product) => (

          <div
            key={product.id}
            className="border rounded-lg p-4 hover:shadow-lg transition"
          >

            <img
              src={product.image}
              alt={product.name}
              className="w-full h-44 object-contain"
            />

            <h3 className="font-bold mt-4">
              ${product.price}
            </h3>

            <p className="text-gray-600 text-sm mt-2">
              {product.name}
            </p>

 <button
              onClick={() => moveToCart(item)}
              className="flex items-center gap-2 text-brand-blue text-sm border border-blue-100 rounded-lg px-3 py-1.5 w-full justify-center"
            >
              Move to cart
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}