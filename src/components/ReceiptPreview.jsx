export default function ReceiptPreview({
  open,
  onClose,
  cart,
  customer,
  subtotal,
  tax,
  total,
}) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-lg p-6 w-full max-w-md"
      >
        <h2 className="text-xl font-semibold text-[#b08c42]">
          Receipt Preview
        </h2>
        <div className="mt-3">
          <div>Customer: {customer || "Walk-in"}</div>
          <div>Date: {new Date().toLocaleString()}</div>

          <div className="mt-4 space-y-2">
            {cart.map((it) => (
              <div key={it.id} className="flex justify-between">
                <div>
                  {it.name} × {it.qty}
                </div>
                <div>KSh {(it.price * it.qty).toLocaleString()}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 border-t pt-3">
            <div className="flex justify-between">
              <div>Subtotal</div>
              <div>KSh {subtotal.toLocaleString()}</div>
            </div>
            <div className="flex justify-between">
              <div>Tax</div>
              <div>KSh {tax.toLocaleString()}</div>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <div>Total</div>
              <div>KSh {total.toLocaleString()}</div>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 py-2 bg-gray-100 rounded"
            >
              Close
            </button>
            <button
              onClick={() => {
                window.print();
              }}
              className="flex-1 py-2 bg-[#b08c42] text-white rounded"
            >
              Print
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
