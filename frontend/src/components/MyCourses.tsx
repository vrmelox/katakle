"use client"

import { useState } from "react"
import Image from "next/image"
import VisibilityIcon from '@mui/icons-material/Visibility'
import EditIcon from '@mui/icons-material/Edit'
import BarChartIcon from '@mui/icons-material/BarChart'
import PeopleIcon from '@mui/icons-material/People'
import StarIcon from '@mui/icons-material/Star'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import TrendingDownIcon from '@mui/icons-material/TrendingDown'

interface Course {
  id: string
  title: string
  image: string
  status: 'published' | 'draft' | 'pending'
  students: number
  revenue: number
  rating: number
  completion: number
  trend: 'up' | 'down' | 'stable'
  trendValue: number
  lastUpdated: string
}

const MyCourses = () => {
  const courses: Course[] = [
    {
      id: '1',
      title: 'Complete React Masterclass 2024',
      image: '/entre-passion.jpg',
      status: 'published',
      students: 1234,
      revenue: 24500,
      rating: 4.9,
      completion: 78,
      trend: 'up',
      trendValue: 12,
      lastUpdated: '2 days ago'
    },
    {
      id: '2',
      title: 'Web Design Pro: From Zero to Hero',
      image: '/entre-passion.jpg',
      status: 'published',
      students: 892,
      revenue: 14400,
      rating: 4.7,
      completion: 65,
      trend: 'up',
      trendValue: 8,
      lastUpdated: '1 week ago'
    },
    {
      id: '3',
      title: 'Python Basics for Beginners',
      image: '/entre-passion.jpg',
      status: 'published',
      students: 567,
      revenue: 6100,
      rating: 4.8,
      completion: 82,
      trend: 'stable',
      trendValue: 0,
      lastUpdated: '3 days ago'
    },
    {
      id: '4',
      title: 'Advanced Node.js Development',
      image: '/entre-passion.jpg',
      status: 'draft',
      students: 0,
      revenue: 0,
      rating: 0,
      completion: 0,
      trend: 'stable',
      trendValue: 0,
      lastUpdated: '5 hours ago'
    }
  ]

  const getStatusBadge = (status: Course['status']) => {
    const styles = {
      published: 'bg-green-100 text-green-700 border-green-200',
      draft: 'bg-gray-100 text-gray-700 border-gray-200',
      pending: 'bg-yellow-100 text-yellow-700 border-yellow-200'
    }
    const labels = {
      published: 'Published',
      draft: 'Draft',
      pending: 'Pending Review'
    }
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${styles[status]}`}>
        {labels[status]}
      </span>
    )
  }

  const getTrendIcon = (trend: Course['trend'], value: number) => {
    if (trend === 'up') {
      return <TrendingUpIcon sx={{ fontSize: 16 }} className="text-green-500" />
    }
    if (trend === 'down') {
      return <TrendingDownIcon sx={{ fontSize: 16 }} className="text-red-500" />
    }
    return null
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
      {/* Header */}
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">My Courses</h2>
          <p className="text-sm text-gray-500">Manage and track your course performance</p>
        </div>
        <button className="text-sm font-semibold text-accent hover:underline">
          View All
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
                {[
                    {id: 1, label: "Course"},
                    {id: 2, label: "Status"},
                    {id: 3, label: "Students"},
                    {id: 4, label: "Revenue"},
                    {id: 5, label: "Rating"},
                    {id: 6, label: "Completion"},
                    {id: 7, label: "Actions"},
                ].map((header) => (
                    <th key={header.id} className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        {header.label}
                    </th>
                ))}
            </tr>
          </thead>
          <tbody>
            {courses.map((course, index) => (
              <tr 
                key={course.id} 
                className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${
                  index === courses.length - 1 ? 'border-0' : ''
                }`}
              >
                {/* Course */}
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={course.image}
                        alt={course.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-900 text-sm truncate max-w-xs">
                        {course.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Updated {course.lastUpdated}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Status */}
                <td className="py-4 px-4 text-center">
                  {getStatusBadge(course.status)}
                </td>

                {/* Students */}
                <td className="py-4 px-4 text-center">
                  {course.status === 'published' ? (
                    <div className="flex items-center justify-center gap-1">
                      <PeopleIcon sx={{ fontSize: 16 }} className="text-gray-400" />
                      <span className="font-semibold text-gray-900">
                        {course.students.toLocaleString()}
                      </span>
                      {course.trend !== 'stable' && (
                        <div className="flex items-center gap-0.5 ml-1">
                          {getTrendIcon(course.trend, course.trendValue)}
                          <span className={`text-xs font-medium ${
                            course.trend === 'up' ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {course.trendValue}%
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <span className="text-gray-400 text-sm">—</span>
                  )}
                </td>

                {/* Revenue */}
                <td className="py-4 px-4 text-center">
                  {course.status === 'published' ? (
                    <span className="font-bold text-green-600">
                      ${course.revenue.toLocaleString()}
                    </span>
                  ) : (
                    <span className="text-gray-400 text-sm">—</span>
                  )}
                </td>

                {/* Rating */}
                <td className="py-4 px-4 text-center">
                  {course.status === 'published' ? (
                    <div className="flex items-center justify-center gap-1">
                      <StarIcon sx={{ fontSize: 16 }} className="text-yellow-400" />
                      <span className="font-semibold text-gray-900">
                        {course.rating}
                      </span>
                    </div>
                  ) : (
                    <span className="text-gray-400 text-sm">—</span>
                  )}
                </td>

                {/* Completion */}
                <td className="py-4 px-4">
                  {course.status === 'published' ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div 
                          className="bg-accent h-full transition-all duration-300"
                          style={{ width: `${course.completion}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-gray-600 min-w-[35px]">
                        {course.completion}%
                      </span>
                    </div>
                  ) : (
                    <span className="text-gray-400 text-sm text-center block">—</span>
                  )}
                </td>

                {/* Actions */}
                <td className="py-4 px-4">
                  <div className="flex items-center justify-center gap-2">
                    <button 
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="View"
                    >
                      <VisibilityIcon sx={{ fontSize: 18 }} className="text-gray-600" />
                    </button>
                    <button 
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <EditIcon sx={{ fontSize: 18 }} className="text-gray-600" />
                    </button>
                    <button 
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Analytics"
                    >
                      <BarChartIcon sx={{ fontSize: 18 }} className="text-gray-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default MyCourses