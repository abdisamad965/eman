import React, { useState, useEffect } from "react";

export default function ManageServices() {
  const [services, setServices] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("services") || "[]");
    setServices(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("services", JSON.stringify(services));
  }, [services]);

  const addService = (e) => {
    e.preventDefault();
    if (!name || !price) return alert("Please fill all fields");

    const newService = {
      id: Date.now(),
      name,
      price: parseFloat(price),
      category,
    };

    setServices([...services, newService]);
    setName("");
    setPrice("");
    setCategory("");
  };

  const deleteService = (id) => {
    setServices(services.filter((s) => s.id !== id));
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-[#13643B] mb-4">
        Manage Services
      </h2>

      <form onSubmit={addService} className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Service name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-full md:w-1/3"
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 rounded w-full md:w-1/3"
        />
        <input
          type="text"
          placeholder="Category (optional)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 rounded w-full md:w-1/3"
        />
        <button
          type="submit"
          className="bg-[#13643B] text-white px-4 py-2 rounded hover:bg-[#0d4b2e]"
        >
          Add Service
        </button>
      </form>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-[#f3f3f3] text-left">
            <th className="p-2 border">Service</th>
            <th className="p-2 border">Category</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr key={s.id}>
              <td className="border p-2">{s.name}</td>
              <td className="border p-2">{s.category || "-"}</td>
              <td className="border p-2">${s.price.toFixed(2)}</td>
              <td className="border p-2 text-center">
                <button
                  onClick={() => deleteService(s.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
