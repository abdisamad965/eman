import { useEffect, useState } from "react";

export default function DailyReport() {
  const [report, setReport] = useState({
    totalRevenue: 0,
    totalSales: 0,
    servicesRendered: {},
    staffCount: {},
  });

  useEffect(() => {
    const raw = JSON.parse(localStorage.getItem("pos_sales")) || [];
    const today = new Date().toLocaleDateString();

    let totalRevenue = 0;
    let totalSales = 0;
    const servicesRendered = {};
    const staffCount = {};

    raw.forEach((sale) => {
      const saleDate = new Date(sale.date).toLocaleDateString();
      if (saleDate === today) {
        totalRevenue += sale.total;
        totalSales += 1;

        sale.cart.forEach((item) => {
          if (servicesRendered[item.name]) {
            servicesRendered[item.name] += item.qty;
          } else {
            servicesRendered[item.name] = item.qty;
          }
        });

        const staff = sale.staff || "Unknown";
        staffCount[staff] = (staffCount[staff] || 0) + 1;
      }
    });

    setReport({
      totalRevenue,
      totalSales,
      servicesRendered,
      staffCount,
    });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-[#b08c42] mb-4">
        Daily Sales Report ({new Date().toLocaleDateString()})
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold text-gray-700">Total Revenue</h2>
          <p className="text-2xl font-bold text-green-600">
            KSh {report.totalRevenue.toLocaleString()}
          </p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold text-gray-700">
            Total Transactions
          </h2>
          <p className="text-2xl font-bold text-blue-600">
            {report.totalSales}
          </p>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="text-lg font-semibold mb-2 text-gray-700">
          Services Rendered
        </h2>
        {Object.entries(report.servicesRendered).length === 0 ? (
          <p className="text-gray-500">No services rendered today.</p>
        ) : (
          <ul className="list-disc list-inside">
            {Object.entries(report.servicesRendered).map(([name, qty]) => (
              <li key={name}>
                {name}: <span className="font-semibold">{qty}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-semibold mb-2 text-gray-700">
          Staff Activity
        </h2>
        {Object.entries(report.staffCount).length === 0 ? (
          <p className="text-gray-500">No staff activity today.</p>
        ) : (
          <ul className="list-disc list-inside">
            {Object.entries(report.staffCount).map(([staff, count]) => (
              <li key={staff}>
                {staff}: <span className="font-semibold">{count} sale(s)</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
