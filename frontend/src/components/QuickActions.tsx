'use client'
import { useState } from 'react'
import { Add, Videocam, Campaign, Message, Close } from '@mui/icons-material'
import Link from 'next/link'

const QuickActions = () => {
  const [open, setOpen] = useState(false)

  const actions = [
    { icon: <Add />, label: 'Create Course', color: 'bg-purple-500', href: '/new-course' },
    { icon: <Videocam />, label: 'Schedule Live', color: 'bg-blue-500', href: '/new-live-session' },
    { icon: <Campaign />, label: 'Send Announcement', color: 'bg-green-500', href: '/#' },
    { icon: <Message />, label: 'Messages', color: 'bg-yellow-500', href: '/messages' },
  ]

  return (
    <div className="fixed bottom-8 right-8 z-50 text-black cursor-pointer">
      {open && (
        <div className="absolute bottom-20 right-0 space-y-3 mb-2">
          {actions.map((action, i) => (
            <div key={i} className="flex items-center gap-3 justify-end animate-in slide-in-from-bottom">
              <span className="bg-white cursor-pointer px-3 py-2 rounded-lg shadow-lg text-sm font-semibold whitespace-nowrap">
                {action.label}
              </span>
              <Link href={action.href} className={`${action.color} text-white cursor-pointer p-3 rounded-full shadow-lg hover:scale-110 transition-transform`}>
                {action.icon}
              </Link>
            </div>
          ))}
        </div>
      )}
      
      <button
        onClick={() => setOpen(!open)}
        className="bg-accent text-white p-4 rounded-full shadow-xl hover:scale-110 transition-all"
      >
        {open ? <Close /> : <Add />}
      </button>
    </div>
  )
}

export default QuickActions