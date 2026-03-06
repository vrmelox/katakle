"use client"

import React, { createContext, useContext, useState } from "react"
import { CourseCreateData } from "@/api/courseService"

// ============================
// TYPES
// ============================

interface NewCourseContextType {
    courseData: CourseCreateData
    setCourseData: (data: CourseCreateData) => void
    createdCourseUuid: string | null
    setCreatedCourseUuid: (uuid: string) => void
}

// ============================
// DEFAULT STATE
// ============================

const defaultCourseData: CourseCreateData = {
    title: "",
    description: "",
    domain_id: 0,
    cover_image: "",
    cover_video: "",
    type: "premium",
    level: "beginner",
    price: 0,
    discount_price: 0,
    language: "",
    duration: "",
    what_you_will_learn: [],
    prerequisites: [],
    audiences: [],
    materials: [],
}

// ============================
// CONTEXT
// ============================

const NewCourseContext = createContext<NewCourseContextType | undefined>(undefined)

export const NewCourseProvider = ({ children }: { children: React.ReactNode }) => {
    const [courseData, setCourseData] = useState<CourseCreateData>(defaultCourseData)
    const [createdCourseUuid, setCreatedCourseUuid] = useState<string | null>(null)

    return (
        <NewCourseContext.Provider value={{ courseData, setCourseData, createdCourseUuid, setCreatedCourseUuid }}>
            {children}
        </NewCourseContext.Provider>
    )
}

export const useNewCourse = () => {
    const ctx = useContext(NewCourseContext)
    if (!ctx) throw new Error("useNewCourse must be used within a NewCourseProvider")
    return ctx
}
