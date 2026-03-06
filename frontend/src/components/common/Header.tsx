"use client"

import Link from "next/link"
import { User } from "@/types/types"

const Header = ({user}: {user: User | null}) => {
    const navItems = [
        {
            label: "Courses",
            href: "/courses",
        },
        {
            label: "Instructors",
            href: "/instructors",
        },
        {
            label: "Pricing",
            href: "/pricing",
        },
        {
            label: "About",
            href: "/about",
        }
    ]

    return (
        <header className="flex items-center justify-between px-8 py-6">
            <Link href="/">
                <h1 className="logo font-extrabold text-4xl text-primary hover:opacity-80 transition-opacity cursor-pointer">
                    EduHive
                </h1>
            </Link>
            
            <nav className="hidden md:flex items-center gap-8">
                {navItems.map((item) => (
                    <Link 
                        key={item.label} 
                        href={item.href}
                        className="text-black hover:text-primary transition-colors font-medium md:text-lg"
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>
            
            {user ? (
            <section className="flex items-center gap-4">
                <Link href={`/${user.role}`}>
                    <button className="px-6 py-2 text-black rounded-lg border border-transparent hover:text-primary hover:border-primary transition-colors font-medium md:text-lg cursor-pointer">
                        Dashboard
                        </button>
                </Link>
            </section>
            ): (
            <section className="flex items-center gap-4">
                <Link href="/login">
                    <button className="px-6 py-2 text-black rounded-lg border border-transparent hover:text-primary hover:border-primary transition-colors font-medium md:text-lg cursor-pointer">
                        Login
                    </button>
                </Link>
                <Link href="/register">
                    <button className="px-6 py-2 text-black rounded-lg border border-black font-medium hover:bg-primary hover:text-white transition-colors md:text-lg cursor-pointer">
                        Get Started
                    </button>
                </Link>
            </section>
            )}

            {/* Mobile menu button */}
            <button className="md:hidden p-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
        </header>
    )
}

export default Header