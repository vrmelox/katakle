"use client";

import Header from "@/components/common/Header";
import { useAuth } from "@/contexts/AuthContext";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user } = useAuth();
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <div className="max-w-7xl mx-auto w-full">
                <Header user={user}/>
            </div>
            <div className="flex-1 flex items-center justify-center p-4 py-8">
                <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                    {children}
                </div>
            </div>
            <div className="pb-4 text-center text-sm text-gray-500">
                &copy; {new Date().getFullYear()} Educhive. All rights reserved.
            </div>
        </div>
    );
}
