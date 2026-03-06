"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "@mui/icons-material"

// ─── Types ────────────────────────────────────────────────────────────────────
interface CalendarEvent {
  id: number
  date: string // "YYYY-MM-DD"
  title: string
  color: string // tailwind bg class
}

// ─── Mock events ──────────────────────────────────────────────────────────────
const EVENTS: CalendarEvent[] = [
  { id: 1, date: "2026-02-05", title: "Cours React", color: "bg-blue-400" },
  { id: 2, date: "2026-02-05", title: "Review sprint", color: "bg-emerald-400" },
  { id: 3, date: "2026-02-12", title: "Live session", color: "bg-violet-400" },
  { id: 4, date: "2026-02-18", title: "Examen final", color: "bg-rose-400" },
  { id: 5, date: "2026-02-22", title: "Cours TypeScript", color: "bg-amber-400" },
  { id: 6, date: "2026-02-22", title: "Office hours", color: "bg-sky-400" },
  { id: 7, date: "2026-02-27", title: "Présentation EIP", color: "bg-emerald-400" },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────
const DAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"]
const MONTHS = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
]

function toKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

// Monday = 0 offset
function getFirstDayOffset(year: number, month: number) {
  const day = new Date(year, month, 1).getDay()
  return day === 0 ? 6 : day - 1
}

// ─── Component ────────────────────────────────────────────────────────────────
const CalendarBoard = () => {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const [selected, setSelected] = useState<string | null>(
    toKey(today.getFullYear(), today.getMonth(), today.getDate())
  )

  const daysInMonth = getDaysInMonth(year, month)
  const offset = getFirstDayOffset(year, month)
  const todayKey = toKey(today.getFullYear(), today.getMonth(), today.getDate())

  const eventMap = EVENTS.reduce<Record<string, CalendarEvent[]>>((acc, e) => {
    acc[e.date] = acc[e.date] ? [...acc[e.date], e] : [e]
    return acc
  }, {})

  const selectedEvents = selected ? (eventMap[selected] ?? []) : []

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1) }
    else setMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1) }
    else setMonth(m => m + 1)
  }

  // Build grid cells
  const cells: (number | null)[] = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
  ]
  // Pad to full weeks
  while (cells.length % 7 !== 0) cells.push(null)

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 w-full max-w-sm font-sans select-none">

      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={prevMonth}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft fontSize="small" />
        </button>

        <h2 className="text-base font-semibold text-gray-800">
          {MONTHS[month]} {year}
        </h2>

        <button
          onClick={nextMonth}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronRight fontSize="small" />
        </button>
      </div>

      {/* ── Day headers ── */}
      <div className="grid grid-cols-7 mb-2">
        {DAYS.map(d => (
          <div key={d} className="text-center text-xs font-medium text-gray-400 py-1">
            {d}
          </div>
        ))}
      </div>

      {/* ── Grid ── */}
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} />

          const key = toKey(year, month, day)
          const isToday = key === todayKey
          const isSelected = key === selected
          const hasEvents = !!eventMap[key]
          const dots = eventMap[key] ?? []

          return (
            <button
              key={key}
              onClick={() => setSelected(isSelected ? null : key)}
              className={`
                relative flex flex-col items-center justify-center rounded-xl mx-auto
                w-9 h-9 text-sm font-medium transition-all duration-150
                ${isSelected
                  ? "bg-emerald-500 text-white shadow-md shadow-emerald-200"
                  : isToday
                  ? "bg-emerald-50 text-emerald-600 font-semibold"
                  : "text-gray-700 hover:bg-gray-100"
                }
              `}
            >
              {day}
              {/* Event dots */}
              {hasEvents && (
                <div className="flex gap-0.5 absolute bottom-1">
                  {dots.slice(0, 3).map((e, di) => (
                    <span
                      key={di}
                      className={`w-1 h-1 rounded-full ${isSelected ? "bg-white/70" : e.color}`}
                    />
                  ))}
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* ── Selected day events ── */}
      {selected && (
        <div className="mt-5 pt-4 border-t border-gray-100">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
            {selectedEvents.length > 0
              ? `${selectedEvents.length} événement${selectedEvents.length > 1 ? "s" : ""}`
              : "Aucun événement"}
          </p>
          <div className="flex flex-col gap-2">
            {selectedEvents.map(event => (
              <div key={event.id} className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full shrink-0 ${event.color}`} />
                <span className="text-sm text-gray-700">{event.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default CalendarBoard