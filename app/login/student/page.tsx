'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BookOpen, User, Lock, ArrowRight, ArrowLeft } from 'lucide-react'

export default function StudentLoginPage() {
    const [loading, setLoading] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        // Simulate login
        setTimeout(() => {
            setLoading(false)
            alert('Login functionality coming soon!')
        }, 1500)
    }

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-background">

            {/* Left Side - Visual & Branding */}
            <div className="hidden md:flex flex-1 bg-primary text-primary-foreground flex-col justify-between p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-green-900 opacity-90" />

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 bg-secondary/20 rounded-full blur-3xl" />

                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-3 w-fit hover:opacity-80 transition-opacity">
                        <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                            <BookOpen className="h-6 w-6 text-white" />
                        </div>
                        <span className="font-bold text-xl tracking-tight">UNN Bookshop</span>
                    </Link>
                </div>

                <div className="relative z-10 max-w-md">
                    <h1 className="text-4xl font-bold mb-6">Welcome Back, Lion/Lioness! 🦁</h1>
                    <p className="text-lg text-white/80 leading-relaxed">
                        Access your personalized dashboard to manage your textbooks, view past questions, and track your orders seamlessly.
                    </p>
                </div>

                <div className="relative z-10 text-sm text-white/60">
                    <p>© {new Date().getFullYear()} University of Nigeria, Nsukka.</p>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="flex-1 flex items-center justify-center p-6 md:p-12 relative">
                <Link href="/" className="absolute top-8 left-8 md:hidden text-muted-foreground hover:text-foreground transition-colors">
                    <ArrowLeft className="h-6 w-6" />
                </Link>

                <div className="w-full max-w-sm space-y-8">
                    <div className="text-center md:text-left space-y-2">
                        <div className="inline-block md:hidden bg-primary/10 p-3 rounded-xl mb-4 text-primary">
                            <BookOpen className="h-8 w-8" />
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight">Student Login</h2>
                        <p className="text-muted-foreground">Enter your Reg Number to access your account.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label htmlFor="regNumber" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                    Reg Number / Email
                                </label>
                                <div className="relative">
                                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <input
                                        id="regNumber"
                                        type="text"
                                        placeholder="e.g. 2021/123456"
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-10 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <label htmlFor="password" className="text-sm font-medium leading-none">
                                        Password
                                    </label>
                                    <Link href="#" className="text-sm font-medium text-primary hover:underline">
                                        Forgot password?
                                    </Link>
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <input
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-10 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <Button type="submit" className="w-full" size="lg" disabled={loading}>
                            {loading ? (
                                <div className="flex items-center gap-2">
                                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                    Logging in...
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    Sign In to Dashboard <ArrowRight className="h-4 w-4" />
                                </div>
                            )}
                        </Button>
                    </form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">
                                Don't have an account?
                            </span>
                        </div>
                    </div>

                    <div className="text-center">
                        <Link href="/register/student" className="text-primary font-medium hover:underline">
                            Create Student Account
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
