import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const data = [
  { month: 'Jan', course1: 2400, course2: 1200, course3: 800 },
  { month: 'Feb', course1: 1398, course2: 2100, course3: 900 },
  { month: 'Mar', course1: 9800, course2: 3200, course3: 1200 },
  { month: 'Apr', course1: 3908, course2: 2400, course3: 1100 },
  { month: 'May', course1: 4800, course2: 2800, course3: 1300 },
  { month: 'Jun', course1: 3800, course2: 2600, course3: 1000 },
]

const RevenueGraph = () => {
  return (
    <div className="bg-white text-gray-400 rounded-2xl p-6 shadow-sm w-full">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-900">Revenue Overview</h2>
        <p className="text-sm text-gray-500">Monthly revenue by course</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorCourse1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id="colorCourse2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id="colorCourse3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1}/>
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          
          <XAxis 
            dataKey="month" 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          
          <YAxis 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          
          <Tooltip 
            formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
            labelStyle={{ fontWeight: 'bold', marginBottom: '4px' }}
          />
          
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }}
            formatter={(value) => {
              const names: Record<string, string> = {
                course1: 'React Masterclass',
                course2: 'Web Design Pro',
                course3: 'Python Basics'
              }
              return names[value] || value
            }}
          />
          
          <Area 
            type="monotone" 
            dataKey="course1" 
            stackId="1" 
            stroke="#8b5cf6" 
            fill="url(#colorCourse1)"
            strokeWidth={2}
          />
          <Area 
            type="monotone" 
            dataKey="course2" 
            stackId="1" 
            stroke="#10b981" 
            fill="url(#colorCourse2)"
            strokeWidth={2}
          />
          <Area 
            type="monotone" 
            dataKey="course3" 
            stackId="1" 
            stroke="#f59e0b" 
            fill="url(#colorCourse3)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-gray-100">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-purple-500" />
            <span className="text-xs text-gray-500">React Masterclass</span>
          </div>
          <p className="text-lg font-bold text-gray-900">$24.5k</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-xs text-gray-500">Web Design Pro</span>
          </div>
          <p className="text-lg font-bold text-gray-900">$14.4k</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="text-xs text-gray-500">Python Basics</span>
          </div>
          <p className="text-lg font-bold text-gray-900">$6.1k</p>
        </div>
      </div>
    </div>
  )
}

export default RevenueGraph