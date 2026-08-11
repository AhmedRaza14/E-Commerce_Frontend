// Week 03: order summary — subtotal, discount, tax, and total all derive
// from the live cart items, so the total updates dynamically as items are
// added, removed, or their quantity changes (no more hardcoded numbers).
import { Link } from 'react-router-dom';

export default function CartSummary({ items }) {
  const isEmpty = items.length === 0

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // Simple illustrative discount/tax rules, both proportional to the
  // subtotal so they never show a value when the cart is empty.
  const discount = subtotal > 100 ? subtotal * 0.1 : 0;
  const tax = subtotal * 0.05;

  const total = subtotal - discount + tax;

  return (
    <div className="bg-white rounded-lg border p-5">

      <h3 className="font-semibold mb-4">
        Have a coupon?
      </h3>

      <div className="flex mb-5">

        <input
          placeholder="Add coupon"
          disabled={isEmpty}
          className="border rounded-l px-3 py-2 flex-1 disabled:bg-gray-50"
        />

        <button disabled={isEmpty} className="bg-blue-600 text-white px-4 rounded-r disabled:opacity-40">
          Apply
        </button>

      </div>

      <div className="space-y-3 text-sm">

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-red-500">
          <span>Discount</span>
          <span>-${discount.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-green-500">
          <span>Tax</span>
          <span>+${tax.toFixed(2)}</span>
        </div>

        <hr />

        <div className="flex justify-between font-bold text-xl">

          <span>Total</span>

          <span>${total.toFixed(2)}</span>

        </div>

      </div>

      {isEmpty ? (
        <button
          disabled
          className="w-full mt-6 bg-success text-white py-3 rounded cursor-not-allowed opacity-40 text-center font-medium block"
        >
          Checkout
        </button>
      ) : (
        <Link
          to="/checkout"
          className="w-full mt-6 bg-success hover:opacity-90 text-white py-3 rounded text-center font-medium block transition-all"
        >
          Checkout
        </Link>
      )}

    </div>
  );
}
