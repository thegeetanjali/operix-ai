import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const data = [
  { day: "11 Apr", sales: 1600 },
  { day: "12 Apr", sales: 1800 },
  { day: "13 Apr", sales: 2600 },
  { day: "14 Apr", sales: 2400 },
  { day: "15 Apr", sales: 3000 },
  { day: "16 Apr", sales: 2200 },
  { day: "17 Apr", sales: 3500 },
]

export default function SalesChart() {
  return (
    <>
      <h2 className="text-lg font-semibold mb-4">Sales Overview</h2>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="sales"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  )
}
