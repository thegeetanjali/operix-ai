import StatCard from '../components/StatCard';
import { FiTrendingUp, FiShoppingBag, FiBarChart2, FiCheckCircle, FiClock, FiXCircle } from 'react-icons/fi';
import { FaFileCsv } from "react-icons/fa";
import { MdCategory } from 'react-icons/md';


const salesStats = [
  { title: 'Revenue', value: '$24,680', icon: 'revenue' },
  { title: 'Sales', value: '492', icon: 'orders' },
  { title: 'Orders', value: '252', icon: 'orders' },
  { title: 'Restock Alerts', value: '28', icon: 'alerts' },
];

const topProducts = [
  { name: 'Wireless Earbuds', category: 'Electronics', price: '$178', sales: '$12,480', icon: <FiShoppingBag className="text-blue-500 w-6 h-6" /> },
  { name: 'Nike Running Shoes', category: 'Footwear', price: '$390', sales: '$9,600', icon: <FiShoppingBag className="text-yellow-500 w-6 h-6" /> },
  { name: 'Digital Camera', category: 'Electronics', price: '$520', sales: '$1,650', icon: <FiShoppingBag className="text-pink-500 w-6 h-6" /> },
];

const salesReport = [
  { date: '18 Apr 2024', customer: 'Akash Patel', product: 'Wireless Earbuds', category: 'Electronics', status: 'Completed' },
  { date: '16 Apr 2024', customer: 'Brian', product: 'Nike Running Shoes', category: 'Footwear', status: 'Pending' },
  { date: '17 Apr 2024', customer: 'Adam', product: 'DSLR Camera', category: 'Electronics', status: 'Completed' },
  { date: '16 Apr 2024', customer: 'Priya', product: 'Perfume', category: 'Accessories', status: 'Cancelled' },
];

const Sales = () => {
  return (
    <div className="relative min-h-screen bg-gray-50">

      {/* Fixed Stats Row */}
      <div className="fixed top-[72px] left-64 right-0 z-20 bg-gray-50 px-6 py-4 border-b">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {salesStats.map((stat, idx) => (
            <StatCard key={idx} title={stat.title} value={stat.value} icon={stat.icon} />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-[160px] px-6 pb-8 grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* LEFT SECTION */}
        <div className="xl:col-span-2 flex flex-col gap-6">

          {/* Sales Performance */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <FiBarChart2 className="text-blue-500 w-5 h-5" />
                  <h2 className="text-lg font-semibold">Sales Performance</h2>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  Based on current sales trends, you should restock
                  <span className="font-semibold text-blue-500"> 28 product(s)</span> to avoid shortages.
                </p>
              </div>

              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
                View AI Recommendation
              </button>
            </div>

            {/* Chart Placeholder */}
            <div className="h-72 rounded-lg border border-dashed flex flex-col items-center justify-center text-gray-300">
              <FiTrendingUp className="w-16 h-16" />
              <span className="mt-2 text-sm">Sales Chart Area</span>
            </div>
          </div>

          {/* Sales Report */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Sales Report</h2>
              <button className="flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1.5 rounded-lg text-sm font-medium">
                <FaFileCsv /> Export CSV
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-gray-400 border-b">
                  <tr>
                    <th className="py-3 text-left">Date</th>
                    <th className="text-left">Customer</th>
                    <th className="text-left">Product</th>
                    <th className="text-left">Category</th>
                    <th className="text-left">Status</th>
                    <th className="text-left">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {salesReport.map((row, idx) => (
                    <tr key={idx} className="border-b last:border-none">
                      <td className="py-3">{row.date}</td>
                      <td>{row.customer}</td>
                      <td>{row.product}</td>
                      <td>{row.category}</td>
                      <td>
                        {row.status === 'Completed' && (
                          <span className="inline-flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-full text-xs">
                            <FiCheckCircle /> Completed
                          </span>
                        )}
                        {row.status === 'Pending' && (
                          <span className="inline-flex items-center gap-1 text-yellow-600 bg-yellow-50 px-2 py-1 rounded-full text-xs">
                            <FiClock /> Pending
                          </span>
                        )}
                        {row.status === 'Cancelled' && (
                          <span className="inline-flex items-center gap-1 text-red-600 bg-red-50 px-2 py-1 rounded-full text-xs">
                            <FiXCircle /> Cancelled
                          </span>
                        )}
                      </td>
                      <td>
                        <button className="text-blue-600 text-xs font-medium hover:underline">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="flex flex-col gap-6">

          {/* Top Selling Products */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-lg font-semibold mb-4">Top Selling Products</h2>

            <div className="space-y-4">
              {topProducts.map((prod, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      {prod.icon}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{prod.name}</p>
                      <p className="text-xs text-gray-400">{prod.category}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-semibold text-sm">{prod.price}</p>
                    <p className="text-xs text-green-500">{prod.sales}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sales by Category */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MdCategory className="text-blue-500 w-5 h-5" />
              Sales by Category
            </h2>

            <div className="flex items-center gap-6">
              {/* Pie Placeholder */}
              <div className="w-28 h-28 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl">
                50%
              </div>

              <div className="flex flex-col gap-2 text-sm">
                <div className="flex justify-between gap-6">
                  <span className="flex items-center gap-2"><FiShoppingBag className="text-blue-500" /> Electronics</span>
                  <span className="text-gray-400">45%</span>
                </div>
                <div className="flex justify-between gap-6">
                  <span className="flex items-center gap-2"><FiShoppingBag className="text-yellow-500" /> Footwear</span>
                  <span className="text-gray-400">25%</span>
                </div>
                <div className="flex justify-between gap-6">
                  <span className="flex items-center gap-2"><FiShoppingBag className="text-pink-500" /> Accessories</span>
                  <span className="text-gray-400">20%</span>
                </div>
                <div className="flex justify-between gap-6">
                  <span className="flex items-center gap-2"><FiShoppingBag className="text-gray-400" /> Appliances</span>
                  <span className="text-gray-400">10%</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Sales;
