import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CartItem from '../components/CartItem'
import CartSummary from '../components/CartSummary'
import ServiceFeatures from '../components/ServiceFeatures'
import DiscountBanner from '../components/DiscountBanner'
import { useCart } from '../context/CartContext'
import { savedProducts as initialSavedProducts } from '../data/cartData'

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, addToCart } = useCart()
  const [saved, setSaved] = useState(initialSavedProducts)

  const handleRemove = (id) => removeFromCart(id)
  const handleQuantityChange = (id, qty) => updateQuantity(id, qty)
  const handleClearCart = () => clearCart()
  const handleSaveForLater = (item) => {
    setSaved((prev) => [...prev, item])
    removeFromCart(item.id)
  }
  const handleMoveToCart = (item) => {
    setSaved((prev) => prev.filter((product) => product.id !== item.id))
    addToCart(item, 1)
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 py-8">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="mb-6 text-3xl font-bold">My Cart ({cartItems.length})</h1>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              {cartItems.length === 0 ? (
                <div className="rounded-lg border bg-white p-8 text-center text-gray-500">
                  <p className="mb-3 text-lg font-medium">Your cart is empty.</p>
                  <Link to="/products" className="text-sm font-medium text-blue-600 hover:underline">
                    Continue shopping
                  </Link>
                </div>
              ) : (
                cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onRemove={handleRemove}
                    onQuantityChange={handleQuantityChange}
                    onSaveForLater={handleSaveForLater}
                  />
                ))
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <Link to="/products" className="rounded bg-blue-600 px-5 py-2 text-white">
                  Back to shop
                </Link>

                <button
                  onClick={handleClearCart}
                  className="rounded border px-5 py-2 text-red-500"
                  disabled={cartItems.length === 0}
                >
                  Remove all
                </button>
              </div>
            </div>

            <CartSummary items={cartItems} />
          </div>

          <ServiceFeatures />

          <div className="mt-8 rounded-lg border bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold">Saved for later</h2>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
              {saved.map((product) => (
                <div key={product.id} className="rounded-lg border p-4 transition hover:shadow-lg">
                  <img src={product.image} alt={product.name} className="h-44 w-full object-contain" />
                  <h3 className="mt-4 font-bold">${product.price.toFixed(2)}</h3>
                  <p className="mt-2 text-sm text-gray-600">{product.name}</p>

                  <button
                    onClick={() => handleMoveToCart(product)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-blue-100 px-3 py-1.5 text-sm text-blue-600"
                  >
                    Move to cart
                  </button>
                </div>
              ))}
            </div>
          </div>

          <DiscountBanner />
        </div>
      </div>

      <Footer />
    </>
  )
}//                   </p>
//                   <p className="text-sm text-gray-500">Seller: {item.seller}</p>
//                   <div className="flex items-center gap-4 mt-3">
//                     <button onClick={() => remove(item.id)} className="text-sm text-red-500 border border-red-200 rounded-lg px-3 py-1">
//                       Remove
//                     </button>
//                     <button
//                       onClick={() => {
//                         setSaved((prev) => [...prev, item]);
//                         remove(item.id);
//                       }}
//                       className="text-sm text-brand-blue"
//                     >
//                       Save for later
//                     </button>
//                   </div>
//                 </div>
//                 <div className="flex sm:flex-col items-start sm:items-end justify-between gap-2 shrink-0">
//                   <p className="font-semibold text-gray-800">${(item.price * item.qty).toFixed(2)}</p>
//                   <select
//                     value={item.qty}
//                     onChange={(e) => updateQty(item.id, e.target.value)}
//                     className="border border-gray-200 rounded-lg px-2 py-1.5 text-sm"
//                   >
//                     {[1, 2, 3, 5, 9, 10].map((n) => (
//                       <option key={n} value={n}>Qty: {n}</option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//             ))
//           )}

//           <div className="flex flex-col sm:flex-row justify-between gap-3 mt-4">
//             <Link to="/products" className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg px-5 py-2.5 text-sm font-medium text-gray-700">
//               <ArrowLeft size={16} /> Back to shop
//             </Link>
//             <button onClick={() => setItems([])} className="border border-gray-300 rounded-lg px-5 py-2.5 text-sm font-medium text-gray-700">
//               Remove all
//             </button>
//           </div>
//         </div>

//         {/* Order summary */}
//         <div className="border border-gray-200 rounded-xl p-5 h-fit">
//           <p className="text-sm text-gray-500 mb-2">Have a coupon?</p>
//           <div className="flex mb-5">
//             <input className="flex-1 border border-gray-200 rounded-l-lg px-3 py-2 text-sm" placeholder="Add coupon" />
//             <button className="bg-gray-100 text-gray-700 rounded-r-lg px-4 text-sm font-medium">Apply</button>
//           </div>

//           <div className="space-y-2 text-sm mb-4">
//             <div className="flex justify-between text-gray-600">
//               <span>Subtotal:</span> <span className="text-gray-800 font-medium">${subtotal.toFixed(2)}</span>
//             </div>
//             <div className="flex justify-between text-gray-600">
//               <span>Discount:</span> <span className="text-red-500 font-medium">- ${discount.toFixed(2)}</span>
//             </div>
//             <div className="flex justify-between text-gray-600">
//               <span>Tax:</span> <span className="text-green-600 font-medium">+ ${tax.toFixed(2)}</span>
//             </div>
//           </div>

//           <div className="flex justify-between items-center border-t border-gray-100 pt-4 mb-4">
//             <span className="font-semibold text-gray-800">Total:</span>
//             <span className="text-xl font-bold text-gray-800">${total.toFixed(2)}</span>
//           </div>

//           <button className="w-full bg-green-500 hover:bg-green-600 text-white rounded-lg py-3 text-sm font-semibold mb-3">
//             Checkout
//           </button>
//           <div className="flex justify-center gap-2 text-xs text-gray-400">
//             <span className="border border-gray-200 rounded px-2 py-1">AMEX</span>
//             <span className="border border-gray-200 rounded px-2 py-1">MC</span>
//             <span className="border border-gray-200 rounded px-2 py-1">PayPal</span>
//             <span className="border border-gray-200 rounded px-2 py-1">VISA</span>
//             <span className="border border-gray-200 rounded px-2 py-1">Pay</span>
//           </div>
//         </div>
//       </div>

//       {/* Trust badges */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8">
//         <Badge icon={<Lock size={18} />} title="Secure payment" />
//         <Badge icon={<MessageSquare size={18} />} title="Customer support" />
//         <Badge icon={<Truck size={18} />} title="Free delivery" />
//       </div>

//       {/* Saved for later */}
//       <h2 className="text-lg font-bold text-gray-800 mb-4">Saved for later</h2>
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
//         {saved.map((item) => (
//           <div key={item.id} className="border border-gray-200 rounded-xl p-3">
//             <img src={item.image} alt={item.name} className="w-full aspect-square object-cover rounded-lg mb-2" />
//             <p className="font-semibold text-gray-800">${item.price.toFixed(2)}</p>
//             <p className="text-sm text-gray-500 line-clamp-2 mb-2">{item.name}</p>
//             <button
//               onClick={() => moveToCart(item)}
//               className="flex items-center gap-2 text-brand-blue text-sm border border-blue-100 rounded-lg px-3 py-1.5 w-full justify-center"
//             >
//               <ShoppingCart size={14} /> Move to cart
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* Discount banner */}
//       <div className="rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
//         <div className="text-white">
//           <h3 className="text-xl font-bold mb-1">Super discount on more than 100 USD</h3>
//           <p className="text-sm text-blue-50">Have you ever finally just write dummy info</p>
//         </div>
//         <button className="bg-orange-400 text-white rounded-lg px-6 py-2.5 text-sm font-medium shrink-0">
//           Shop now
//         </button>
//       </div>
//     </div>
//   );
// }

// function Badge({ icon, title }) {
//   return (
//     <div className="flex items-center gap-3">
//       <div className="w-11 h-11 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center shrink-0">
//         {icon}
//       </div>
//       <div>
//         <p className="font-medium text-gray-800 text-sm">{title}</p>
//         <p className="text-xs text-gray-400">Have you ever finally just</p>
//       </div>
//     </div>
//   );
// }



