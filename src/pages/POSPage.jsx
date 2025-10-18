import { useEffect, useState } from "react";
import ReceiptPreview from "../components/ReceiptPreview";

const SERVICE_CATALOG = [
  { id: "s1", category: "Hair Dressing", name: "Wash & Set", price: 800 },
  { id: "s2", category: "Hair Dressing", name: "Cut & Style", price: 1200 },
  { id: "s3", category: "Hair Dressing", name: "Coloring", price: 2500 },
  { id: "s4", category: "Hair Extensions", name: "Weave Install", price: 3500 },
  { id: "s5", category: "Nails", name: "Manicure", price: 800 },
  { id: "s6", category: "Nails", name: "Pedicure", price: 1000 },
  {
    id: "s7",
    category: "Therapeutic Massage",
    name: "Full Body Massage",
    price: 3000,
  },
  { id: "s8", category: "Natural Hair", name: "Twist Outs", price: 1500 },
  {
    id: "s9",
    category: "Barbering Services",
    name: "Mens Haircut",
    price: 600,
  },
];

export default function POSPage() {
  const [catalog, setCatalog] = useState(SERVICE_CATALOG);
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem("pos_cart_demo");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [customer, setCustomer] = useState("");
  const [showReceiptPreview, setShowReceiptPreview] = useState(false);

  useEffect(() => {
    localStorage.setItem("pos_cart_demo", JSON.stringify(cart));
  }, [cart]);

  const filtered = catalog.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.category.toLowerCase().includes(query.toLowerCase())
  );

  function addToCart(service) {
    setCart((c) => {
      const exists = c.find((i) => i.id === service.id);
      if (exists) {
        return c.map((i) =>
          i.id === service.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...c, { ...service, qty: 1 }];
    });
  }

  function changeQty(id, newQty) {
    if (newQty <= 0) {
      setCart((c) => c.filter((i) => i.id !== id));
    } else {
      setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: newQty } : i)));
    }
  }

  function clearCart() {
    setCart([]);
  }

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = Math.round(subtotal * 0.16); // example 16%
  const total = subtotal + tax;

  function printReceipt() {
    // open a new window and print a nicely formatted receipt
    const win = window.open("", "_blank", "width=600,height=800");
    if (!win) return;
    const html = `
      <html>
      <head>
        <title>Receipt</title>
        <style>
          body { font-family: Arial, sans-serif; padding:20px; color:#333; }
          h1 { color:#b08c42; }
          .items { margin-top: 20px; }
          .item { display:flex; justify-content:space-between; margin:6px 0; }
          .total { font-weight:700; margin-top:20px; border-top:1px dashed #ccc; padding-top:10px; }
        </style>
      </head>
      <body>
        <h1>Beauty Lounge</h1>
        <div>Customer: ${customer || "Walk-in"}</div>
        <div>Date: ${new Date().toLocaleString()}</div>
        <div class="items">
          ${cart
            .map(
              (it) =>
                `<div class="item"><div>${it.name} x ${it.qty}</div><div>KSh ${(
                  it.price * it.qty
                ).toLocaleString()}</div></div>`
            )
            .join("")}
        </div>
        <div class="total">
          <div>Subtotal: KSh ${subtotal.toLocaleString()}</div>
          <div>Tax: KSh ${tax.toLocaleString()}</div>
          <div style="font-size:18px; margin-top:8px;">Total: KSh ${total.toLocaleString()}</div>
        </div>
        <p style="margin-top:20px;">Thank you for visiting Beauty Lounge!</p>
      </body>
      </html>
    `;
    win.document.write(html);
    win.document.close();
    win.print();
    win.close();
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left: search + catalog (span 2 on large screens) */}
      <div className="lg:col-span-2 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 justify-between">
          <div className="flex-1">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services or category..."
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#b08c42]"
            />
          </div>

          <div className="mt-3 sm:mt-0 flex gap-3">
            <input
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              placeholder="Customer name (optional)"
              className="border rounded-lg px-4 py-2 focus:outline-none"
            />
            <button
              onClick={() => setShowReceiptPreview(true)}
              className="bg-[#b08c42] text-white px-4 py-2 rounded-md"
            >
              Preview
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((s) => (
            <div
              key={s.id}
              className="bg-white rounded-xl p-4 shadow hover:shadow-lg transition"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-sm text-gray-500">{s.category}</div>
                  <div className="text-lg font-semibold text-[#b08c42]">
                    {s.name}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">KSh</div>
                  <div className="text-xl font-bold">
                    {" "}
                    {s.price.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => addToCart(s)}
                  className="flex-1 bg-[#b08c42] text-white py-2 rounded-md"
                >
                  + Add
                </button>
                <button
                  onClick={() =>
                    setCatalog((c) => c.filter((x) => x.id !== s.id))
                  }
                  className="px-3 py-2 bg-gray-100 rounded-md text-sm"
                  title="Hide (demo)"
                >
                  …
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: receipt (summary) */}
      <aside className="bg-white rounded-xl p-4 shadow-lg">
        <h3 className="text-xl font-semibold text-[#b08c42]">Receipt</h3>

        <div className="mt-3 max-h-[50vh] overflow-auto space-y-2">
          {cart.length === 0 ? (
            <div className="text-gray-500">Cart is empty</div>
          ) : (
            cart.map((it) => (
              <div key={it.id} className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{it.name}</div>
                  <div className="text-sm text-gray-500">
                    KSh {it.price.toLocaleString()}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={it.qty}
                    min={0}
                    onChange={(e) => changeQty(it.id, Number(e.target.value))}
                    className="w-16 border rounded px-2 py-1 text-center"
                  />
                  <div className="font-semibold">
                    KSh {(it.price * it.qty).toLocaleString()}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-4 border-t pt-3">
          <div className="flex justify-between text-sm text-gray-600">
            <div>Subtotal</div>
            <div>KSh {subtotal.toLocaleString()}</div>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <div>Tax (16%)</div>
            <div>KSh {tax.toLocaleString()}</div>
          </div>

          <div className="mt-3 flex justify-between items-center text-lg font-bold">
            <div>Total</div>
            <div>KSh {total.toLocaleString()}</div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              onClick={clearCart}
              className="py-2 px-3 bg-gray-100 rounded"
            >
              Clear
            </button>
            <button
              onClick={() => {
                printReceipt();
                clearCart();
              }}
              className="py-2 px-3 bg-[#b08c42] text-white rounded"
            >
              Pay & Print
            </button>
          </div>
        </div>

        <div className="mt-4 text-xs text-gray-500">
          <div>Customer: {customer || "Walk-in"}</div>
          <div className="mt-1">Processed by: Front Desk</div>
        </div>
      </aside>

      {showReceiptPreview && (
        <ReceiptPreview
          open={showReceiptPreview}
          onClose={() => setShowReceiptPreview(false)}
          cart={cart}
          customer={customer}
          subtotal={subtotal}
          tax={tax}
          total={total}
        />
      )}
    </div>
  );
}
