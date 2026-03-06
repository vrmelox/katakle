"use client"

import { Groups2, PlayLesson, Videocam, MonetizationOn } from "@mui/icons-material"
import StatCard from "@/components/StatCard"
import CalendarBoard from "@/components/CalendarBoard"
import RevenueGraph from "@/components/RevenueGraph"
import InscriptionGraph from "@/components/InscriptionGraph"
import MyCourses from "@/components/MyCourses"
import Schedule from "@mui/icons-material/Schedule"
import QuickActions from "@/components/QuickActions"
import TopStudents from "@/components/TopStudents"

const stats = [
  {
    icon: <Groups2 fontSize="medium" sx={{ color: "#099568" }} />,
    value: "40k",
    label: "Total students",
    iconBg: "#e3f3eeff",
    hint: { text: "+12 ce mois", positive: true }
  },
  {
    icon: <PlayLesson fontSize="medium" sx={{ color: "#007FD0" }} />,
    value: "45",
    label: "Courses",
    iconBg: "#e8f0f5ff",
    hint: { text: "+3 cette semaine", positive: true }
  },
  {
    icon: <Videocam fontSize="medium" sx={{ color: "#6CCBE2" }} />,
    value: "120",
    label: "Total Videos",
    iconBg: "#e8f6f9ff",
    hint: { text: "+8 ce mois", positive: true }
  },
  {
    icon: <MonetizationOn fontSize="medium" sx={{ color: "#E59F08" }} />,
    value: "$3200",
    label: "Total Earning",
    iconBg: "#fdf3dcff",
    hint: { text: "-5% vs mois dernier", positive: false }
  }
]   

const InstructorPage = () => {
  return (
    <div className="ml-8 mr-4 my-8 ">
      <div className="">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Dashboard</h1>
        <p className="text-gray-600 mb-2">Welcome back ! Here's what's happening with your courses.</p>
      </div>
      
        <div className="flex gap-4">
            <section className="w-3/4">
                <div className="text-black bg-white py-4 px-6 border border-gray-200 rounded-xl shadow-sm">
                <section className="flex justify-between">
                    {stats.map((stat, index) => (
                    <>
                        <StatCard
                        key={stat.label}
                        icon={stat.icon}
                        value={stat.value}
                        label={stat.label}
                        iconBg={stat.iconBg}
                        hint={stat.hint}
                        />
                        {/* Séparateur vertical sauf après le dernier */}
                        {index < stats.length - 1 && (
                        <div className="h-10 w-px bg-gray-200 mx-4 shrink-0" />
                        )}
                    </>
                    ))}
                </section>
                </div>
            <section className="mt-4">
                <div className="flex justify-between gap-4">
                    <RevenueGraph />
                    <InscriptionGraph />
                </div>
            </section>
            <section className="mt-4">
                <MyCourses />
            </section>
            </section>
            <section className="w-1/4">
                <CalendarBoard />
                    {/* Quick Actions & Alerts */}
        <div className="mt-4 shrink-0 space-y-4">
          {/* Actions Requises */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200">
            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">
              Actions Required
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-red-50 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                  <span className="text-red-600 font-bold text-sm">12</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900">Exercices à corriger</p>
                  <p className="text-xs text-gray-500">En attente depuis 2j</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center shrink-0">
                  <span className="text-yellow-600 font-bold text-sm">5</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900">Questions sans réponse</p>
                  <p className="text-xs text-gray-500">+24h</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                  <span className="text-blue-600 font-bold text-sm">3</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900">Messages non lus</p>
                  <p className="text-xs text-gray-500">Nouveaux aujourd'hui</p>
                </div>
              </div>
            </div>
          </div>
          </div>
          <div className="mt-4">
            <TopStudents />
          </div>
            </section>
            <QuickActions />
        </div>
    </div>
  )
}

export default InstructorPage