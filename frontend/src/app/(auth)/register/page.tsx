"use client";

import { useState } from "react";
import Link from "next/link";
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import SchoolIcon from '@mui/icons-material/School';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import BadgeIcon from '@mui/icons-material/Badge';
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import PhoneIcon from '@mui/icons-material/Phone';

export default function RegisterPage() {
    const { user, register } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();
    const [role, setRole] = useState("learner");
    const [formdata, setFormdata] = useState({
        first_name: "",
        last_name: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        phone: "",
        role: role,
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        if (formdata.password !== formdata.confirmPassword) {
            setError("Passwords don't match!");
            setLoading(false);
            return;
        }

        if (!agreedToTerms) {
            setError("Please agree to the Terms and Conditions");
            setLoading(false);
            return;
        }
        console.log(formdata)
        try {
            await register(
                formdata.first_name,
                formdata.last_name,
                formdata.username,
                formdata.email,
                formdata.password,
                formdata.confirmPassword,
                formdata.role,
                formdata.phone,
            );
            router.push(`/login`);
        } catch (err: any) {
            if (err.response) {
                const status = err.response.status;
                if (status === 409) {
                    setError("User already exists");
                } else {
                    setError(err.response.data?.error || `Error ${status}: Something went wrong`);
                }
            } else if (err.request) {
                setError("Network error: Please check your server connection");
            } else {
                setError("Something went wrong. Please try again later.");
            }
        } finally {
            setLoading(false);
        }
    };

    if (user) {
        router.push(`/${user.role}`);
    }

    return (
        <div className="p-6 md:p-8 text-black">
            <div className="text-center mb-6">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Create Account</h1>
                <p className="text-gray-600">Join thousands of learners and instructors</p>
            </div>

            {/* Role Selection */}
                <select name="role" id="" className="w-full p-4 gap-3 mb-6 p-1 bg-gray-100 rounded-xl" value={role} onChange={(e) => setRole(e.target.value)}>
                   <option value=""> Select Role</option>
                    <option value="learner" selected={role === "learner"}                     className={`flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all ${role === "learner"
                        ? "bg-white text-accent shadow-md"
                        : "text-gray-500 hover:text-gray-700"
                        }`}
                >
                    <PersonIcon fontSize="medium"/>
                    Learner
                </option>
                <option value="instructor" selected={role === "instructor"}
                    className={`flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all ${role === "instructor"
                        ? "bg-white text-accent shadow-md"
                        : "text-gray-500 hover:text-gray-700"
                        }`}
                >
                    <SchoolIcon fontSize="small" />
                    Instructor
                </option>
                </select>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name Input */}
                <div>
                    <label htmlFor="first_name" className="block text-sm font-medium text-gray-700 mb-2">
                        First Name
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <BadgeIcon className="text-gray-400" fontSize="small" />
                        </div>
                        <input
                            id="first_name"
                            type="text"
                            required
                            value={formdata.first_name}
                            onChange={(e) => setFormdata({ ...formdata, first_name: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            placeholder="John Doe"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="last_name" className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <BadgeIcon className="text-gray-400" fontSize="small" />
                        </div>
                        <input
                            id="last_name"
                            type="text"
                            required
                            value={formdata.last_name}
                            onChange={(e) => setFormdata({ ...formdata, last_name: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            placeholder="Doe"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                        Username
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <PersonIcon className="text-gray-400" fontSize="small" />
                        </div>
                        <input
                            id="username"
                            type="text"
                            required
                            value={formdata.username}
                            onChange={(e) => setFormdata({ ...formdata, username: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            placeholder="JohnDoe"
                        />
                    </div>
                </div>
                {/*Phone input */}
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <PhoneIcon className="text-gray-400" fontSize="small" />
                        </div>
                        <input
                            id="phone"
                            type="text"
                            required
                            value={formdata.phone}
                            onChange={(e) => setFormdata({ ...formdata, phone: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            placeholder="1234567890"
                        />
                    </div>
                </div>

                {/* Email Input */}
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <EmailIcon className="text-gray-400" fontSize="small" />
                        </div>
                        <input
                            id="email"
                            type="email"
                            required
                            value={formdata.email}
                            onChange={(e) => setFormdata({ ...formdata, email: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            placeholder="you@example.com"
                        />
                    </div>
                </div>

                {/* Password Input */}
                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                        Password
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <LockIcon className="text-gray-400" fontSize="small" />
                        </div>
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            required
                            value={formdata.password}
                            onChange={(e) => setFormdata({ ...formdata, password: e.target.value })}
                            className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            placeholder="• • • • • • • •"
                            minLength={8}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                        >
                            {showPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                        </button>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">Must be at least 8 characters</p>
                </div>

                {/* Confirm Password Input */}
                <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                        Confirm Password
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <LockIcon className="text-gray-400" fontSize="small" />
                        </div>
                        <input
                            id="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            required
                            value={formdata.confirmPassword}
                            onChange={(e) => setFormdata({ ...formdata, confirmPassword: e.target.value })}
                            className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            placeholder="• • • • • • • •"
                            minLength={8}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                        >
                            {showConfirmPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                        </button>
                    </div>
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-start gap-2">
                    <input
                        id="terms"
                        type="checkbox"
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        className="mt-1 rounded border-gray-300 text-accent focus:ring-accent"
                    />
                    <label htmlFor="terms" className="text-sm text-gray-600">
                        I agree to the{" "}
                        <Link href="#" className="text-accent hover:underline font-medium">
                            Terms and Conditions
                        </Link>{" "}
                        and{" "}
                        <Link href="#" className="text-accent hover:underline font-medium">
                            Privacy Policy
                        </Link>
                    </label>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    onClick={handleSubmit}
                    disabled={!agreedToTerms}
                    className={agreedToTerms ? "cursor-pointer w-full bg-accent text-white py-3 rounded-xl font-bold hover:bg-accent/90 transition-all shadow-lg hover:shadow-accent/30" : "w-full bg-blue-300 text-white py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-accent/30"}
                >
                    Create Account
                </button>
                {error && <p className="text-red-500 text-sm">{error}</p>}
            </form>

            {/* Divider */}
            <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">Or sign up with</span>
                </div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-3">
                <button className="flex text-black items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all font-medium">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Google
                </button>
                <button className="flex text-black items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all font-medium">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub
                </button>
            </div>

            {/* Sign In Link */}
            <div className="mt-6 text-center text-sm text-gray-600">
                Already have an account?{" "}
                <Link href="/login" className="text-accent hover:underline font-semibold">
                    Sign in
                </Link>
            </div>
        </div>
    );
}
