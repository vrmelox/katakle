"use client"

import Menu from "@/components/Menu"
import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary">Wait ...while the user is cooking</div>
      </div>
    );
  }

  return (
    <section>
      <div className="min-h-screen flex bg-linear-to-br from-slate-50 to-purple-50">
        {/* LEFT - Hidden on mobile */}
        <div className="hidden md:block md:w-[8%] lg:w-[16%] xl:w-[14%] p-4">
          <Link
            href="/"
            className="flex items-center justify-center lg:justify-start gap-2"
          >
            <Image src="/asteblue.svg" alt="logo" width={50} height={50} />
            <span className="hidden lg:block font-bold text-accent">Eduhive</span>
          </Link>
          <Menu isMobile={false} />
        </div>

        {/* RIGHT - Full width on mobile */}
        <div className="w-full md:w-[92%] lg:w-[84%] xl:w-[86%] bg-[#E3E8E9] overflow-scroll flex flex-col">
          <Navbar />
          {children}
        </div>
      </div>
    </section>
  );
}
