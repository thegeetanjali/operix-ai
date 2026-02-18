import React from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { BsStars } from "react-icons/bs";
import { MdDownload } from "react-icons/md";

const inventoryData = [
	{ product: "Apple iPhone 14", category: "Electronics", stock: 65, status: "In Stock" },
	{ product: "Nike Running Shoes", category: "Footwear", stock: 8, status: "Low Stock" },
	{ product: "Office Chair", category: "Furniture", stock: 23, status: "In Stock" },
	{ product: "Digital Camera", category: "Electronics", stock: 5, status: "Low Stock" },
	{ product: "Bluetooth Speaker", category: "Electronics", stock: 0, status: "Out of Stock" },
	{ product: "Digital Watch", category: "Accessories", stock: 45, status: "In Stock" },
	{ product: "Coffee Maker", category: "Appliances", stock: 3, status: "Low Stock" },
	{ product: "DSLR Tripod", category: "Accessories", stock: 0, status: "Out of Stock" },
];

const lowStockAlerts = [
	{ product: "Nike Running Shoes", category: "Footwear", left: 8 },
	{ product: "Coffee Maker", category: "Appliances", left: 3 },
	{ product: "Digital Camera", category: "Electronics", left: 5 },
];

export default function Inventory() {
	return (
		<div className="flex flex-col lg:flex-row gap-6 w-full">
			{/* Main Inventory Table */}
			<div className="flex-1 min-w-0">
				{/* AI Recommendation Banner */}
				<div className="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-xl px-6 py-4 mb-6">
					<div className="flex items-center gap-3">
						<div className="bg-blue-100 p-2 rounded-full">
							<BsStars className="text-blue-500 w-6 h-6" />
						</div>
						<div>
							<div className="font-semibold text-gray-800 text-base">Intelligent Restocking</div>
							<div className="text-gray-500 text-sm">Based on current sales trends, you should restock <span className="font-bold text-blue-600">28 product(s)</span> to avoid shortages.</div>
						</div>
					</div>
					<button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm shadow transition">View AI Recommendation</button>
				</div>

				{/* Inventory List Card */}
				<div className="bg-white rounded-xl shadow p-4 md:p-6">
					<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
						<div className="font-semibold text-lg text-gray-800">Inventory List</div>
						<div className="flex flex-col md:flex-row gap-2 md:gap-4 w-full md:w-auto">
							<input className="border rounded-lg px-3 py-2 text-sm w-full md:w-56" placeholder="Search products..." />
							<select className="border rounded-lg px-3 py-2 text-sm w-full md:w-40">
								<option>All Categories</option>
							</select>
							<select className="border rounded-lg px-3 py-2 text-sm w-full md:w-36">
								<option>All Status</option>
							</select>
							<button className="flex items-center gap-2 bg-green-50 text-green-700 border border-green-200 px-3 py-2 rounded-lg text-sm font-medium hover:bg-green-100 transition">
								<MdDownload className="w-4 h-4" /> CSV
							</button>
						</div>
					</div>

					{/* Table */}
					<div className="overflow-x-auto">
						<table className="min-w-full text-sm">
							<thead>
								<tr className="bg-gray-50 text-gray-500">
									<th className="px-4 py-2 text-left font-medium">Product</th>
									<th className="px-4 py-2 text-left font-medium">Category</th>
									<th className="px-4 py-2 text-center font-medium">Stock</th>
									<th className="px-4 py-2 text-center font-medium">Status</th>
									<th className="px-4 py-2 text-center font-medium">Actions</th>
								</tr>
							</thead>
							<tbody>
								{inventoryData.map((item, idx) => (
									<tr key={item.product} className="border-b last:border-b-0 hover:bg-gray-50">
										<td className="px-4 py-3 font-medium text-gray-800">{item.product}</td>
										<td className="px-4 py-3 text-gray-500">{item.category}</td>
										<td className="px-4 py-3 text-center font-semibold text-gray-700">{item.stock}</td>
										<td className="px-4 py-3 text-center">
											{item.status === "In Stock" && (
												<span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">In Stock</span>
											)}
											{item.status === "Low Stock" && (
												<span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-semibold">Low Stock</span>
											)}
											{item.status === "Out of Stock" && (
												<span className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-semibold">Out of Stock</span>
											)}
										</td>
										<td className="px-4 py-3 text-center">
											<button className="inline-flex items-center justify-center w-8 h-8 rounded hover:bg-gray-100 text-blue-600 mr-1">
												<FiEdit2 className="w-4 h-4" />
											</button>
											<button className="inline-flex items-center justify-center w-8 h-8 rounded hover:bg-gray-100 text-red-500">
												<FiTrash2 className="w-4 h-4" />
											</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					{/* Pagination */}
					<div className="flex items-center justify-between mt-4 text-xs text-gray-500">
						<div>Showing 1 to 8 of 242 entries</div>
						<div className="flex gap-1">
							<button className="px-2 py-1 rounded bg-gray-100">1</button>
							<button className="px-2 py-1 rounded hover:bg-gray-100">2</button>
							<button className="px-2 py-1 rounded hover:bg-gray-100">3</button>
						</div>
					</div>
				</div>
			</div>

			{/* Right Sidebar: Low Stock Alerts & Inventory List */}
			<div className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-6">
				{/* Low Stock Alerts */}
				<div className="bg-white rounded-xl shadow p-4">
					<div className="font-semibold text-base text-gray-800 mb-3 flex items-center gap-2">
						<span className="text-yellow-500">⚠️</span> Low Stock Alerts
					</div>
					<ul className="space-y-3">
						{lowStockAlerts.map((item, idx) => (
							<li key={item.product} className="flex items-center justify-between bg-yellow-50 rounded-lg px-3 py-2">
								<div>
									<div className="font-medium text-gray-800 text-sm">{item.product}</div>
									<div className="text-xs text-gray-500">{item.category}</div>
								</div>
								<div className="flex items-center gap-2">
									<span className="text-yellow-700 font-bold text-sm">{item.left} left</span>
									<button className="text-xs text-blue-600 underline">Detail</button>
								</div>
							</li>
						))}
					</ul>
				</div>

				{/* Inventory List (Quick) */}
				<div className="bg-white rounded-xl shadow p-4">
					<div className="font-semibold text-base text-gray-800 mb-3">Inventory List</div>
					<ul className="space-y-3">
						{lowStockAlerts.map((item) => (
							<li key={item.product} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
								<div>
									<div className="font-medium text-gray-800 text-sm">{item.product}</div>
									<div className="text-xs text-gray-500">{item.category}</div>
								</div>
								<span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-semibold">{item.left} left</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}
