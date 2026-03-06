"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { MenuItem } from "@/types/types"
import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"

const menuItems = (role: string): MenuItem[] => [
    {
        label: "Home",
        href: "/",
        icon: "/icons/home.png",
        visible: ["learner", "instructor", "admin"],
        isLogout: false,
    },
    {
        label: "Dashboard",
        href: `/${role}`,
        icon: "/icons/dashboard.png",
        visible: ["learner", "instructor", "admin"],
        isLogout: false,
    },
    {
        label: "Courses",
        href: "/list/courses",
        icon: "/icons/catalog.png",
        visible: ["learner", "instructor", "admin"],
        isLogout: false,
    },
    {
        label: "My Learning",
        href: "/my-learning",
        icon: "/icons/learning.png",
        visible: ["learner"],
        isLogout: false,
    },
    {
        label: "My Courses",
        href: "/instructor/courses",
        icon: "/icons/courses.png",
        visible: ["instructor"],
        isLogout: false,
    },
    {
        label: "Students",
        href: "/instructor/students",
        icon: "/icons/users.png",
        visible: ["instructor"],
        isLogout: false,
    },
    {
        label: "Analytics",
        href: "/instructor/analytics",
        icon: "/icons/analytics.png",
        visible: ["instructor"],
        isLogout: false,
    },
    {
        label: "Certificates",
        href: "/certificates",
        icon: "/icons/certificate.png",
        visible: ["learner", "instructor", "admin"],
        isLogout: false,
    },
    {
        label: "Live",
        href: "/live",
        icon: "/icons/live.png",
        visible: ["learner", "instructor", "admin"],
        isLogout: false,
    },
    {
        label: "Exercises",
        href: "/exercises",
        icon: "/icons/exercise.png",
        visible: ["instructor"],
        isLogout: false,
    },
    {
        label: "Manage Users",
        href: "/admin/users",
        icon: "/icons/users.png",
        visible: ["admin"],
        isLogout: false,
    },
    {
        label: "Manage Courses",
        href: "/admin/courses",
        icon: "/icons/manage-courses.png",
        visible: ["admin"],
        isLogout: false,
    },
    {
        label: "Domains",
        href: "/admin/domains",
        icon: "/icons/domains.png",
        visible: ["admin"],
        isLogout: false,
    },
    {
        label: "Reports",
        href: "/admin/reports",
        icon: "/icons/reports.png",
        visible: ["admin"],
        isLogout: false,
    },
    {
        label: "Payments",
        href: "/admin/payments",
        icon: "/icons/payments.png",
        visible: ["admin"],
        isLogout: false,
    },
    {
        label: "Statistics",
        href: "/admin/statistics",
        icon: "/icons/analytics.png",
        visible: ["admin"],
        isLogout: false,
    },
    {
        label: "Messages",
        href: "/messages",
        icon: "/icons/messages.png",
        visible: ["learner", "instructor", "admin"],
        isLogout: false,
    },
    {
        label: "Notifications",
        href: "/notifications",
        icon: "/icons/notification.png",
        visible: ["learner", "instructor", "admin"],
        isLogout: false,
    },
    {
        label: "Settings",
        href: "/settings",
        icon: "/icons/setting.png",
        visible: ["learner", "instructor", "admin"],
        isLogout: false,
    },
    {
        label: "Profile",
        href: "/profile",
        icon: "/icons/profil.png",
        visible: ["learner", "instructor", "admin"],
        isLogout: false,
    },
    {
        label: "Logout",
        href: "/logout",
        icon: "/icons/logout.png",
        visible: ["learner", "instructor", "admin"],
        isLogout: true,
    },
];

interface MenuProps {
    isMobile: boolean;
}

export default function Menu({ isMobile }: MenuProps) {
    const { user, logout } = useAuth();
    const pathname = usePathname();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!user) {
        return (
            <div className="mt-4 text-sm">
                <div className="flex items-center justify-center p-4">
                    <span className="text-gray-500">A minute...the user is cooking</span>
                </div>
            </div>
        );
    }

    const { role } = user;

    const isActiveLink = (href: string) => {
        if (href === "/") {
            return pathname === href;
        }
        return pathname?.startsWith(href);
    };

    const handleLogout = async () => {
        try {
            await fetch("/api/auth/logout", { method: "POST" });

            localStorage.removeItem("token");
            localStorage.removeItem("userRole");

            window.location.href = "/login";
        } catch (error) {
            console.error("Error during logout:", error);
        }
    };

    if (!mounted) {
        return null;
    }

    const renderMenuItem = (item: MenuItem) => {
        const isActive = isActiveLink(item.href);

        if (item.isLogout) {
            return (
                <button
                    key={item.label}
                    onClick={handleLogout}
                    className={`w-full flex items-center gap-4 py-3 px-4 rounded-xl transition-all duration-300 group border text-gray-600 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-blue-50/50 hover:text-blue-600 border-transparent hover:border-blue-100 hover:shadow-sm ${isMobile ? 'justify-start' : 'justify-center lg:justify-start'
                        }`}
                >
                    <div className="shrink-0 rounded-lg transition-all duration-300 bg-gray-100 group-hover:bg-gradient-to-br group-hover:from-blue-100 group-hover:to-blue-100">
                        <Image
                            src={item.icon}
                            alt={`${item.label} icon`}
                            width={40}
                            height={40}
                            className="w-5 h-5 object-contain transition-all duration-300 opacity-70 group-hover:opacity-100 group-hover:scale-105"
                        />
                    </div>
                    <span className={`font-medium transition-all duration-300 ${isMobile ? 'block' : 'hidden lg:block'
                        }`}>
                        {item.label}
                    </span>
                </button>
            );
        }

            return (
                <Link
                    href={item.href}
                    key={item.label}
                    className={`flex items-center gap-4 py-3 rounded-xl transition-all duration-300 group border ${isActive
                        ? 'bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 text-[#2D5F3F] shadow-md border-green-200'
                        : 'text-gray-600 hover:bg-gradient-to-r hover:from-green-50/50 hover:to-emerald-50/50 hover:text-gray-900 border-transparent hover:border-green-100 hover:shadow-sm'
                        } ${isMobile ? 'justify-start' : 'justify-center lg:justify-start'}`}
                >
                    <div
                        className={`shrink-0 p-2 rounded-lg transition-all duration-300 ${isActive
                            ? 'bg-gradient-to-br from-green-200 to-emerald-200 shadow-sm'
                            : 'bg-gray-100 group-hover:bg-gradient-to-br group-hover:from-green-100 group-hover:to-emerald-100'
                            }`}
                    >
                        <Image
                            src={item.icon}
                            alt={`${item.label} icon`}
                            width={40}
                            height={40}
                            className={`w-8 h-8 object-contain transition-all duration-300 ${isActive
                                ? 'opacity-100 scale-110'
                                : 'opacity-70 group-hover:opacity-100 group-hover:scale-105'
                                }`}
                        />
                    </div>
                    <span
                        className={`font-medium transition-all duration-300 ${isActive ? 'font-semibold' : ''
                            } ${isMobile ? 'block' : 'hidden lg:block'}`}
                    >
                        {item.label}
                    </span>
                </Link>
            );
    };

    return (
        <div className="flex flex-col h-full">
            {/* Section principale */}
            <div className="flex-1 overflow-y-auto">
                <div className="mt-4 space-y-1">
                    {/* Items généraux */}
                    {menuItems(role).map(item => {
                        if (item.visible.includes(role)) {
                            return renderMenuItem(item);
                        }
                    })}
                </div>
            </div>
        </div>
    );
}