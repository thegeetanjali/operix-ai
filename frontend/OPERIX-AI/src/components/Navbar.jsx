import { useState, useRef } from 'react'
import { FiSearch, FiChevronDown } from 'react-icons/fi'

export default function Navbar() {
  const [fromDate, setFromDate] = useState('2021-06-10')
  const [toDate, setToDate] = useState('2021-10-10')
  const fromDateRef = useRef(null)
  const toDateRef = useRef(null)

  const formatDisplayDate = (dateStr) => {
    const date = new Date(dateStr)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = date.getFullYear()
    return `${day}-${month}-${year}`
  }

  return (
    <header className="bg-gray-50 py-4 px-6">
      <div className="flex items-center justify-between">
        {/* Title */}
        <h1 className="text-2xl font-semibold">Dashboard</h1>

        <div className="flex items-center gap-4">
          {/* Search Input */}
          <div className="flex items-center bg-white rounded-lg shadow px-4 py-2 gap-2 w-36">
            <FiSearch className="text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search"
              className="outline-none bg-transparent text-sm text-gray-600 w-full"
            />
          </div>

          {/* From Date */}
          <div 
            className="relative flex items-center justify-between bg-white rounded-lg shadow px-4 py-2 gap-2 cursor-pointer w-36"
            onClick={() => fromDateRef.current?.showPicker()}
          >
            <span className="text-sm text-gray-700">{formatDisplayDate(fromDate)}</span>
            <FiChevronDown className="text-gray-400 w-4 h-4" />
            <input
              ref={fromDateRef}
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </div>

          {/* To Date */}
          <div 
            className="relative flex items-center justify-between bg-white rounded-lg shadow px-4 py-2 gap-2 cursor-pointer w-36"
            onClick={() => toDateRef.current?.showPicker()}
          >
            <span className="text-sm text-gray-700">{formatDisplayDate(toDate)}</span>
            <FiChevronDown className="text-gray-400 w-4 h-4" />
            <input
              ref={toDateRef}
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
