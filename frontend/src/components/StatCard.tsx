import { StatCardProps } from "../types/types"

const StatCard = ({ icon, value, label, iconBg, hint }: StatCardProps) => {
  return (
    <div className="flex items-center gap-3">
      <div
        className="rounded-full w-11 h-11 flex items-center justify-center shrink-0"
        style={{ backgroundColor: iconBg }}
      >
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-bold text-gray-900 leading-tight">{value}</span>
        <span className="text-sm text-gray-500 whitespace-nowrap">{label}</span>
        {hint && (
          <span className={`text-xs font-medium mt-0.5 ${hint.positive ? "text-emerald-500" : "text-red-400"}`}>
            {hint.text}
          </span>
        )}
      </div>
    </div>
  )
}

export default StatCard