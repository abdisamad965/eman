import { useState } from "react";

const servicesList = [
  { id: 1, name: "Hair Styling", price: 20 },
  { id: 2, name: "Facial", price: 35 },
  { id: 3, name: "Makeup", price: 50 },
  { id: 4, name: "Nail Care", price: 15 },
];

export default function Sales() {
  const [sales, setSales] = useState([]);
  const [selectedService, setSelectedService] = useState(servicesList[0]);
  const [quantity, setQuantity] = useState(1);

  // Add sale
  const addSale = () => {
    const newSale = {
      ...selectedService,
      quantity,
      total: selectedService.price * quantity,
      date: new Date().toLocaleTimeString(),
    };
    setSales([...sales, newSale]);
  };

  // Print receipt
  const printReceipt = () => {
    let receipt = "=== Beauty Lounge Receipt ===\n";
    sales.forEach((sale, i) => {
      receipt += `${i + 1}. ${sale.name} x ${sale.quantity} = $${sale.total}\n`;
    });
    const totalAmount = sales.reduce((sum, sale) => sum + sale.total, 0);
    receipt += `\nTotal: $${totalAmount}\n`;
    receipt += "Thank you for visiting Beauty Lounge!\n";
    console.log(receipt); // This will show in console
    alert(receipt); // Quick demo popup
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Sales</h2>

      {/* Add Sale Form */}
      <div className="flex gap-4 mb-6">
        <select
          value={selectedService.id}
          onChange={(e) =>
            setSelectedService(
              servicesList.find((s) => s.id === parseInt(e.target.value))
            )
          }
          className="p-2 border rounded"
        >
          {servicesList.map((service) => (
            <option key={service.id} value={service.id}>
              {service.name} (${service.price})
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value))}
          className="p-2 border rounded w-20"
        />

        <button
          onClick={addSale}
          className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700 transition"
        >
          Add Sale
        </button>

        <button
          onClick={printReceipt}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          Print Receipt
        </button>
      </div>

      {/* Sales List */}
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">#</th>
            <th className="border p-2">Service</th>
            <th className="border p-2">Qty</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Total</th>
            <th className="border p-2">Time</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale, index) => (
            <tr key={index}>
              <td className="border p-2">{index + 1}</td>
              <td className="border p-2">{sale.name}</td>
              <td className="border p-2">{sale.quantity}</td>
              <td className="border p-2">${sale.price}</td>
              <td className="border p-2">${sale.total}</td>
              <td className="border p-2">{sale.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
