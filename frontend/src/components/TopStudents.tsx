const TopStudents = () => {
  const students = [
    { name: 'Alice Johnson', course: 'React Masterclass', progress: 95, avatar: '/femo.jpg' },
    { name: 'Bob Wilson', course: 'Web Design Pro', progress: 87, avatar: '/pino.jpg' },
    { name: 'Carol Martinez', course: 'Python Basics', progress: 92, avatar: '/filo.jpg' },
  ]

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200">
      <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">
        Top Students
      </h3>
      <div className="space-y-3">
        {students.map((student, i) => (
          <div key={i} className="flex items-center gap-3">
            <img src={student.avatar} className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{student.name}</p>
              <p className="text-xs text-gray-500 truncate">{student.course}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-accent">{student.progress}%</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TopStudents
