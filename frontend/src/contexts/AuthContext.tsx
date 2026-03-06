"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { api } from '../api/api';
import { User } from "@/types/types";

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<User | null>
    register: (first_name: string, last_name: string, username: string, email: string, password: string, confirmPassword: string, role: string, phone: string) => Promise<User | null>
    logout: () => void
    updateUser: (user: User) => void
    isAuthenticated: boolean
    loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');

        if (token && userStr && userStr !== "undefined") {
            try {
                setUser(JSON.parse(userStr));
                setIsAuthenticated(true);
            } catch (error) {
                console.error("Failed to parse user from localStorage:", error);
                localStorage.removeItem('user');
                localStorage.removeItem('token');
            }
        }
        setLoading(false);
    }, []);

    const login = async (email: string, password: string) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            const { token, user } = response.data.data;

            if (token && user) {
                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(user));
                setUser(user);
                setIsAuthenticated(true);
            }

            return user;
        } catch (error) {
            console.error('Login failed:', error);
            throw error;
        }
    };

    const register = async (first_name: string, last_name: string, username: string, email: string, password: string, confirmPassword: string, role: string, phone: string) => {
        try {
            const response = await api.post('/auth/register', { first_name, last_name, username, email, password, confirmPassword, role, phone });
            const { token, user } = response.data.data;

            if (token && user) {
                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(user));
                setUser(user);
                setIsAuthenticated(true);
            }

            return user;
        } catch (error) {
            console.error('Registration failed:', error);
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setIsAuthenticated(false);
    };

    const updateUser = (user: User) => {
        localStorage.setItem('user', JSON.stringify(user));
        setUser(user);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, updateUser, isAuthenticated, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};