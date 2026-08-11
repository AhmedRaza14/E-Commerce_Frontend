import { useEffect, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { img } from '../../utils/helpers'

// Week 03: cart line item — shows image/name/price/qty and now uses
// +/- increment-decrement controls instead of a dropdown, capped at
// the product's available stock so you can never order more than exists.
export default function CartItem({ item, onRemove, onQuantityChange, onSaveForLater }) {
  const [qty, setQty] = useState(item.qty)
  const maxQty = typeof item.stock === 'number' ? item.stock : Infinity

  useEffect(() => {
    setQty(item.qty)
  }, [item.qty])

  const changeQty = (delta) => {
    const nextQty = Math.min(maxQty, Math.max(1, qty + delta))
    if (nextQty === qty) return
    setQty(nextQty)
    onQuantityChange(item.id, nextQty)
  }

  return (
    <div className="mb-4 flex flex-col justify-between rounded-lg border bg-white p-4 md:flex-row">
      <div className="flex gap-4">
        <img
          src={img(item.image)}
          alt={item.name}
          loading="lazy"
          className="h-24 w-24 rounded border object-contain"
          onError={(e) => { e.target.src = 'https://placehold.co/96x96/f7f7f7/999?text=Image' }}
        />

        <div>
          <h3 className="text-lg font-semibold">{item.name}</h3>

          <p className="text-sm text-gray-500">
            Size: {item.size}, Color: {item.color}, Material: {item.material}
          </p>

          <p className="text-sm text-gray-500">Seller: {item.seller}</p>

          <div className="mt-3 flex gap-2">
            <button
              onClick={() => onRemove(item.id)}
              className="rounded border px-3 py-1 text-red-500 hover:bg-red-50"
            >
              Remove
            </button>

            <button
              onClick={() => onSaveForLater(item)}
              className="rounded border px-3 py-1 text-blue-500 hover:bg-blue-50"
            >
              Save for later
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-4 md:mt-0 md:flex-col">
        <p className="text-xl font-bold">${item.price.toFixed(2)}</p>

        {/* Quantity increment / decrement controls */}
        <div className="flex items-center rounded border">
          <button
            type="button"
            onClick={() => changeQty(-1)}
            disabled={qty <= 1}
            aria-label="Decrease quantity"
            className="p-1.5 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Minus size={14} />
          </button>
          <span className="w-8 text-center text-sm font-medium">{qty}</span>
          <button
            type="button"
            onClick={() => changeQty(1)}
            disabled={qty >= maxQty}
            aria-label="Increase quantity"
            className="p-1.5 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Plus size={14} />
          </button>
        </div>

        {typeof item.stock === 'number' && (
          <span className="text-xs text-gray-400">Only {item.stock} in stock</span>
        )}
      </div>
    </div>
  )
}
