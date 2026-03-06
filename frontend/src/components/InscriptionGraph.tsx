"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'

const data = [
  { week: 'Week 1', inscriptions: 45 },
  { week: 'Week 2', inscriptions: 52 },
  { week: 'Week 3', inscriptions: 38 },
  { week: 'Week 4', inscriptions: 67 },
  { week: 'Week 5', inscriptions: 71 },
  { week: 'Week 6', inscriptions: 59 },
]

const InscriptionGraph = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 w-full">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-900">Enrollment Trend</h2>
        <p className="text-sm text-gray-500">Weekly growth pattern</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorInscriptions" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          
          <XAxis 
            dataKey="week" 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          
          <YAxis 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          
          <Tooltip 
            formatter={(value: number) => [`${value} students`, 'Enrollments']}
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          />
          
          <Area 
            type="monotone" 
            dataKey="inscriptions" 
            stroke="#10b981" 
            strokeWidth={3}
            fill="url(#colorInscriptions)"
            dot={{ fill: '#10b981', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Summary */}
      <div className="flex text-gray-400 items-center justify-between mt-6 pt-6 border-t border-gray-100">
        <div>
          <p className="text-sm text-gray-500">Total this period</p>
          <p className="text-3xl font-bold text-gray-900">332</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">vs last period</p>
          <p className="text-lg font-bold text-green-600">+18%</p>
        </div>
      </div>
    </div>
  )
}

export default InscriptionGraph