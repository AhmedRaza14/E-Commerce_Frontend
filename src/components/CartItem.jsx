import { useEffect, useState } from 'react'
import { img } from '../utils/helpers'

export default function CartItem({ item, onRemove, onQuantityChange, onSaveForLater }) {
  const [qty, setQty] = useState(item.qty)
  const maxQty = typeof item.stock === 'number' ? item.stock : 10

  useEffect(() => {
    setQty(item.qty)
  }, [item.qty])

  return (
    <div className="mb-4 flex flex-col justify-between rounded-lg border bg-white p-4 md:flex-row">
      <div className="flex gap-4">
        <img
          src={img(item.image)}
          alt={item.name}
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

        <select
          value={qty}
          onChange={(e) => {
            const nextQty = Number(e.target.value)
            setQty(nextQty)
            onQuantityChange(item.id, nextQty)
          }}
          className="rounded border px-2 py-1"
        >
          {Array.from({ length: Math.max(1, maxQty) }, (_, i) => i + 1).map((number) => (
            <option key={number} value={number}>
              {number}
            </option>
          ))}
        </select>
        {typeof item.stock === 'number' && (
          <span className="text-xs text-gray-400">Only {item.stock} in stock</span>
        )}
      </div>
    </div>
  )
}