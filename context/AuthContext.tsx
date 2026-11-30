'use client'

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import axios from 'axios'

interface User {
    id: number,
    email: string,
    name: string
}

interface AuthContextType {
    user: User | null,
    loading: boolean,
    isAuthenticated: boolean,
    refreshUser: () => Promise<void>
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    const refreshUser = useCallback(async () => {
        try {
            setLoading(true)
            const response = await fetch('/api/auth/me', {
                method: 'GET',
                credentials: 'same-origin',
                cache: 'no-store',
            });

            const data = await response.json();

            if (!response.ok) {
                setUser(null);
                return;
            }

            setUser(data.user);
        } catch (error) {
            setUser(null)
        } finally {
            setLoading(false)
        }
    }, [])

    // logout user
    const logout = async () => {
        try {
            const response = await fetch('/api/auth/logout', {
                method: 'POST',
                credentials: 'same-origin',
            });

            if (!response.ok) {
                throw new Error('Logout failed');
            }

        } finally {
            setUser(null);
        }
    };

    useEffect(() => {
        refreshUser()
    }, [refreshUser])

    const value: AuthContextType = {
        user,
        loading,
        isAuthenticated: !!user,
        refreshUser,
        logout
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            'useAuth must be used inside AuthProvider'
        );
    }

    return context;
};
