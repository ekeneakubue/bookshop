'use client'

import React from 'react'
import Link from 'next/link'
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Clock, FileText, Lock, Filter, ArrowRight } from "lucide-react"

export default function PastQuestionsPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background font-sans text-foreground selection:bg-primary selection:text-primary-foreground">
            <Navbar />

            <main className="flex-1 flex items-center justify-center py-20 px-4">
                <div className="max-w-2xl w-full text-center space-y-8">

                    {/* Visual Element */}
                    <div className="relative mx-auto w-32 h-32 flex items-center justify-center">
                        <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse" />
                        <div className="absolute inset-0 border-2 border-primary/20 rounded-full scale-125" />
                        <div className="bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl rotate-3 transform transition-transform hover:rotate-6">
                            <FileText className="w-12 h-12" />
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-secondary text-secondary-foreground p-2 rounded-lg shadow-lg rotate-12">
                            <Clock className="w-6 h-6" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="inline-flex items-center rounded-full border bg-muted px-3 py-1 text-sm font-medium text-muted-foreground">
                            <span className="flex h-2 w-2 rounded-full bg-secondary mr-2" />
                            Coming Soon
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                            Past Questions Archive
                        </h1>

                        <p className="text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto">
                            This page is where students pay a token to view past questions in all their courses, filtered by departments and faculties.
                        </p>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left max-w-2xl mx-auto mt-12">
                        <div className="p-4 rounded-xl bg-card border shadow-sm">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                                <Filter className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold mb-1">Easy Filtering</h3>
                            <p className="text-sm text-muted-foreground">Find exactly what you need by faculty, department, or course code.</p>
                        </div>
                        <div className="p-4 rounded-xl bg-card border shadow-sm">
                            <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary-foreground mb-3">
                                <Lock className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold mb-1">Premium Access</h3>
                            <p className="text-sm text-muted-foreground">Pay a small token to unlock comprehensive past question archives.</p>
                        </div>
                        <div className="p-4 rounded-xl bg-card border shadow-sm">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                                <FileText className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold mb-1">Complete Archive</h3>
                            <p className="text-sm text-muted-foreground">Access years of past exams to help you prepare effectively.</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                        <Button size="lg" disabled className="w-full sm:w-auto opacity-80 cursor-not-allowed">
                            Join Waitlist
                        </Button>
                        <Link href="/" className="w-full sm:w-auto">
                            <Button size="lg" variant="outline" className="w-full">
                                Back to Home <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </Link>
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    )
}
