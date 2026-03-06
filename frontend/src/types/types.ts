export interface CourseTypes {
    id: number | string;
    title: string;
    image: string;
    description: string;
    price: string;
    category: string;
    instructor: string;
    rating: number;
    level: string;
    duration: string;
    language: string;
    instructorImage: string;
    createdAt: string;
    updatedAt: string;
    enrolledStudents: number;
    status: string;
}

export interface MenuItem {
    label: string;
    href: string;
    icon: string;
    visible: string[];
    isLogout: boolean;
}

export type ResourceType = "video" | "text" | "file" | "image"

export interface Resource {
    id: string
    backendId?: number       // set after the resource is created in the backend
    type: ResourceType
    title: string
    content: string
    order: number
}

export interface SubChapter {
    id: string
    uuid?: string           // set after the sub-chapter is created in the backend
    title: string
    order: number
    resources: Resource[]
    isOpen: boolean
}

export interface Chapter {
    id: string
    uuid?: string           // set after the chapter is created in the backend
    title: string
    order: number
    subChapters: SubChapter[]
    isOpen: boolean
}

export interface LiveSession {
    id: string
    title: string
    shortDescription: string
    date: string
    time: string
    duration: number
    instructor: {
        name: string
        image: string
    }
    price: number
    level: string
    category: string
    coverImage: string
    enrolledCount: number
    maxParticipants: number
    status: 'upcoming' | 'live' | 'completed'
}

export interface User {
    id: string;
    first_name: string;
    last_name: string;
    username: string;
    is_verified?: boolean;
    email: string;
    role: string;
    avatar?: string;
    created_at?: string;
    updated_at?: string;
    country?: string;
    city?: string;
    phone?: string;
    formula?: string;
    birth_date?: string;
}

export interface StatCardProps {
    icon: React.ReactNode
    value: string
    label: string
    iconBg?: string
    iconColor?: string
    hint?: { text: string; positive: boolean }
}