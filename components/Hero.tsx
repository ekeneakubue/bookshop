'use client'

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Book, GraduationCap, Search } from "lucide-react"
import { Button } from "@/components/ui/button"


export default function Hero() {
    // Rebuild
    return (
        <section className="relative overflow-hidden bg-background flex items-center min-h-[calc(100vh-4rem)] py-8 md:py-0">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/10 to-transparent" />
                <div className="absolute top-0 right-0 -mr-24 -mt-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
                <div className="absolute bottom-0 left-0 -ml-24 -mb-24 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
            </div>

            <div className="container relative z-10 mx-auto px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
                    <div className="flex flex-col items-start gap-6 text-left">
                        <div className="inline-flex items-center rounded-full border bg-background px-3 py-1 text-sm font-medium text-muted-foreground shadow-sm transition-colors hover:bg-muted">
                            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse" />
                            <span className="text-secondary-foreground font-semibold">New Session Textbooks Available!</span>
                        </div>

                        <h1 className="text-2xl font-extrabold tracking-tight sm:text-5xl md:text-4xl lg:text-5xl bg-clip-text text-transparent bg-gradient-to-br from-foreground via-foreground to-muted-foreground dark:from-white dark:via-white dark:to-white/70">
                            Your Academic Success <br className="hidden sm:block" />
                            <span className="text-primary">Starts Here.</span>
                        </h1>

                        <p className="max-w-xl text-lg text-muted-foreground sm:text-xl">
                            The official UNN Bookshop — Get all your departmental, faculty, and general studies (GS) books at the best prices. Delivered to your hostel or available for pickup.
                        </p>

                        <div className="flex w-full max-w-sm flex-col gap-4 sm:flex-row sm:max-w-md">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Find your course books (e.g., ENG 101)"
                                    className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-4 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                />
                            </div>
                            <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-primary/20">
                                Search
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                                    <Book className="h-4 w-4 text-primary" />
                                </div>
                                <span>Official Curriculum</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/10">
                                    <GraduationCap className="h-4 w-4 text-secondary-foreground" />
                                </div>
                                <span>Student Verified</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <span>Quick Pickup</span>
                            </div>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-[400px] lg:max-w-[480px]">
                        <div className="relative aspect-square overflow-hidden rounded-xl shadow-2xl ring-1 ring-gray-900/10">
                            <Image
                                src="/images/bookshelf.jpg"
                                alt="UNN Bookshop Collection"
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
                        </div>
                        {/* Decorative background elements behind image */}
                        <div className="absolute -top-12 -right-12 -z-10 h-[300px] w-[300px] rounded-full bg-primary/20 blur-3xl" />
                        <div className="absolute -bottom-12 -left-12 -z-10 h-[300px] w-[300px] rounded-full bg-secondary/20 blur-3xl" />
                    </div>
                </div>
            </div>
        </section>
    )
}
