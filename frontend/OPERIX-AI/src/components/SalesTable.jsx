export default function SalesTable() {
  return (
    <>
      <h2 className="text-lg font-semibold mb-4">Recent Sales</h2>

      <table className="w-full text-sm">
        <thead className="text-gray-500 border-b">
          <tr>
            <th className="text-left py-2">Product</th>
            <th>Sold</th>
            <th>Revenue</th>
          </tr>
        </thead>

        <tbody>
          <tr className="border-b">
            <td className="py-3">Wireless Earbuds</td>
            <td className="text-center">24</td>
            <td className="text-center">$2,160</td>
          </tr>
          <tr className="border-b">
            <td className="py-3">Adidas Sneakers</td>
            <td className="text-center">76</td>
            <td className="text-center">$3,600</td>
          </tr>
        </tbody>
      </table>
    </>
  )
}
