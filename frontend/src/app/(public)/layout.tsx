"use client";

import Header from "../../components/common/Header";
import Footer from "../../components/common/Footer";
import { useAuth } from "@/contexts/AuthContext";

export default function Home({ children }: { children: React.ReactNode }) {
    const { user: theuser } = useAuth();
    return (
        <div className="min-h-screen max-w-7xl mx-auto my-4">
            <Header user={theuser}/>
            {children}
            <Footer />
        </div>
    );
}