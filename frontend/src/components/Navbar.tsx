"use client"
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import SidebarMenu from "@/components/Menu";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import router from "next/router";

interface NotificationItem {
    id: string;
    message: string;
    time: string;
    read: boolean;
    type: 'info' | 'success' | 'warning';
}

const Navbar = () => {
    const { user, logout } = useAuth();
    const [searchQuery, setSearchQuery] = useState("");
    const [showNotifications, setShowNotifications] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [notifications, setNotifications] = useState<NotificationItem[]>([
        { id: '1', message: 'Nouveau devoir soumis par un étudiant', time: '2min', read: false, type: 'info' },
        { id: '2', message: '5 étudiants ont terminé le cours React', time: '1h', read: false, type: 'success' },
        { id: '3', message: 'Date limite du cours JavaScript approche', time: '2h', read: true, type: 'warning' },
    ]);

    const notificationRef = useRef<HTMLDivElement>(null);
    const userMenuRef = useRef<HTMLDivElement>(null);
    const unreadCount = notifications.filter(n => !n.read).length;

    useEffect(() => {
        if (!user) {
            router.push(`/login`);
        }

        const handleClickOutside = (event: MouseEvent) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
                setShowNotifications(false);
            }
            if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
                setShowUserMenu(false);
            }
        };


        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const markAsRead = (notificationId: string) => {
        setNotifications(prev =>
            prev.map(notification =>
                notification.id === notificationId
                    ? { ...notification, read: true }
                    : notification
            )
        );
    };

    const markAllAsRead = () => {
        setNotifications(prev =>
            prev.map(notification => ({ ...notification, read: true }))
        );
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            console.log('Recherche:', searchQuery);
        }
    };

    return (
        <>
            <nav className="z-50 flex items-center justify-between p-4 bg-gray-50 backdrop-blur-sm relative">
                {/* MOBILE MENU BUTTON */}
                <button
                    className="md:hidden mr-4 p-2 text-gray-600 hover:text-gray-900"
                    onClick={() => setShowMobileMenu(true)}
                >
                    <MenuIcon sx={{ fontSize: 24 }} />
                </button>

                {/* SEARCH SECTION */}
                <div className="flex-1 max-w-md">
                    <form onSubmit={handleSearch} className="hidden md:flex items-center">
                        <div className="relative w-full">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <SearchIcon sx={{ fontSize: 16, color: 'rgb(156, 163, 175)' }} />
                            </div>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Rechercher des projets, utilisateurs..."
                                className="w-full pl-10 pr-4 py-2.5 bg-white/70 backdrop-blur-sm border border-gray-200 rounded-xl text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2D5F3F] focus:border-transparent transition-all duration-200 hover:bg-white/80"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery("")}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                >
                                    <span className="h-4 w-4 text-gray-400 hover:text-gray-600 cursor-pointer">×</span>
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* ICONS AND USER SECTION */}
                <div className="flex items-center gap-3">
                    {/* Mobile Search Button */}
                    <button className="md:hidden bg-white/70 backdrop-blur-sm rounded-xl w-10 h-10 flex items-center justify-center hover:bg-white/80 transition-colors duration-200">
                        <SearchIcon sx={{ fontSize: 20, color: 'rgb(75, 85, 99)' }} />
                    </button>

                    {/* Messages */}
                    <div className="relative">
                        <div className="bg-primary hover:bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center cursor-pointer transition-colors">
                            <Image src="/icons/messages.png" alt="Messages" width={20} height={20} />
                        </div>
                    </div>

                    {/* Notifications */}
                    <div className="relative" ref={notificationRef}>
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="bg-white/70 backdrop-blur-sm rounded-xl w-10 h-10 flex items-center justify-center hover:bg-white/80 transition-all duration-200 hover:scale-105 relative"
                        >
                            <div className="bg-accent rounded-full w-7 h-7 flex items-center justify-center cursor-pointer relative">
                                <Image src="/icons/notification.png" alt="" width={20} height={20} />
                            </div>
                            {unreadCount > 0 && (
                                <span className=" absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full text-xs font-medium animate-pulse">
                                    {unreadCount}
                                </span>
                            )}
                        </button>

                        {/* Dropdown des notifications */}
                        {showNotifications && (
                            <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-xl border border-gray-100 z-50 animate-in slide-in-from-top-2 duration-200">
                                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                                    <h3 className="font-semibold text-gray-800">Notifications</h3>
                                    {unreadCount > 0 && (
                                        <button
                                            onClick={markAllAsRead}
                                            className="text-xs text-[#2D5F3F] hover:text-[#4CAF50] font-medium"
                                        >
                                            Tout marquer comme lu
                                        </button>
                                    )}
                                </div>
                                <div className="max-h-64 overflow-y-auto">
                                    {notifications.map((notification) => (
                                        <div
                                            key={notification.id}
                                            onClick={() => markAsRead(notification.id)}
                                            className={`p-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors ${!notification.read ? 'bg-green-50/50' : ''
                                                }`}
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${notification.type === 'info' ? 'bg-blue-500' :
                                                    notification.type === 'success' ? 'bg-green-500' : 'bg-yellow-500'
                                                    }`} />
                                                <div className="flex-1">
                                                    <p className="text-sm text-gray-800 mb-1">{notification.message}</p>
                                                    <p className="text-xs text-gray-500">{notification.time}</p>
                                                </div>
                                                {!notification.read && (
                                                    <div className="w-2 h-2 bg-[#2D5F3F] rounded-full shrink-0 mt-2" />
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-3 text-center border-t border-gray-100">
                                    <button className="text-sm text-[#2D5F3F] hover:text-[#4CAF50] font-medium">
                                        See all notifications
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* User Profile */}
                    <div className="relative" ref={userMenuRef}>
                        <button
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            className="flex items-center gap-3 bg-secondary backdrop-blur-sm rounded-xl px-3 py-2 hover:bg-white/80"
                        >
                            <div className="hidden sm:flex flex-col items-end">
                                <span className="text-sm font-medium text-gray-800">{user.username}</span>
                                <span className="text-xs text-gray-500">{user.role}</span>
                            </div>
                            <div className="relative">
                                <Image
                                    src="/icons/profil.png"
                                    alt="Profile"
                                    width={36}
                                    height={36}
                                    className="rounded-full ring-2 ring-white/50"
                                />
                                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                            </div>
                            <ExpandMoreIcon sx={{ fontSize: 16, color: 'rgb(107, 114, 128)', transition: 'transform 0.2s', transform: showUserMenu ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                        </button>

                        {/* User Menu Dropdown */}
                        {showUserMenu && (
                            <div className="absolute right-0 top-12 w-56 bg-white rounded-xl shadow-xl border border-gray-100 z-50 animate-in slide-in-from-top-2 duration-200">
                                <div className="p-3 border-b border-gray-100">
                                    <div className="flex items-center gap-3">
                                        <Image
                                            src="/icons/profil.png"
                                            alt="Profile"
                                            width={32}
                                            height={32}
                                            className="rounded-full"
                                        />
                                        <div>
                                            <p className="font-medium text-gray-800">{user.first_name} {user.last_name}</p>
                                            <p className="text-xs text-gray-500">{user.email}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="py-2">
                                    <button className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                        <PersonIcon sx={{ fontSize: 16 }} />
                                        Profile
                                    </button>
                                    <button className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                        <SettingsIcon sx={{ fontSize: 16 }} />
                                        Settings
                                    </button>
                                </div>
                                <div className="border-t border-gray-100 py-2">
                                    <button className="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                                        <LogoutIcon sx={{ fontSize: 16 }} />
                                        Logout
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            {/* MOBILE SIDEBAR DRAWER */}
            {showMobileMenu && (
                <div className="fixed inset-0 z-[1001] md:hidden">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={() => setShowMobileMenu(false)}
                    />

                    {/* Sidebar Content */}
                    <div className="absolute left-0 top-0 bottom-0 w-3/4 max-w-xs bg-white shadow-2xl p-4 animate-in slide-in-from-left duration-300">
                        <div className="flex items-center justify-between mb-6">
                            <Link
                                href="/"
                                className="flex items-center gap-2"
                                onClick={() => setShowMobileMenu(false)}
                            >
                                <Image src="/logo.png" alt="logo" width={40} height={40} />
                                <span className="font-bold text-xl">Eduhive</span>
                            </Link>
                            <button
                                onClick={() => setShowMobileMenu(false)}
                                className="p-2 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100"
                            >
                                <CloseIcon sx={{ fontSize: 24 }} />
                            </button>
                        </div>

                        <div onClick={() => setShowMobileMenu(false)}>
                            <SidebarMenu isMobile={true} />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;