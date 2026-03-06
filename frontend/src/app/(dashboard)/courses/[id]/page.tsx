"use client"

import CourseView from "@/components/CourseView"
import { use } from "react"

const CourseViewPage = ({ params }: { params: Promise<{ id: string }> }) => {
    const unwrappedParams = use(params)

    return (
        <div className="m-4">
            <CourseView id={unwrappedParams.id} />
        </div>
    )
}

export default CourseViewPage