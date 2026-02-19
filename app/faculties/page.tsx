'use client'

import { useState } from 'react'
import Link from 'next/link'
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, GraduationCap, Microscope, Palette, Scale, Stethoscope, Calculator, Leaf, Cpu, BookOpen, Building2, Gavel, Cog } from "lucide-react"

// Mock Data for Faculties
const FACULTIES = [
    {
        id: 1,
        name: "General Studies (GS)",
        description: "Compulsory university-wide courses for all students.",
        icon: BookOpen,
        slug: "general-studies",
        bg: "bg-blue-500/10",
        text: "text-blue-600",
        deptCount: 4,
    },
    {
        id: 2,
        name: "Physical Sciences",
        description: "Physics, Chemistry, Geology, Mathematics, and Statistics.",
        icon: Calculator,
        slug: "physical-sciences",
        bg: "bg-emerald-500/10",
        text: "text-emerald-600",
        deptCount: 6,
    },
    {
        id: 3,
        name: "Biological Sciences",
        description: "Biochemistry, Microbiology, Plant Science, and Zoology.",
        icon: Microscope,
        slug: "biological-sciences",
        bg: "bg-green-500/10",
        text: "text-green-600",
        deptCount: 5,
    },
    {
        id: 4,
        name: "Engineering",
        description: "Civil, Mechanical, Electronic, and Electrical Engineering.",
        icon: Cpu,
        slug: "engineering",
        bg: "bg-orange-500/10",
        text: "text-orange-600",
        deptCount: 8,
    },
    {
        id: 5,
        name: "Medical Sciences",
        description: "Medicine, Nursing, Radiography, and Medical Lab Science.",
        icon: Stethoscope,
        slug: "medical-sciences",
        bg: "bg-red-500/10",
        text: "text-red-600",
        deptCount: 7,
    },
    {
        id: 6,
        name: "Law",
        description: "Commercial, International, Private, and Public Law.",
        icon: Gavel,
        slug: "law",
        bg: "bg-purple-500/10",
        text: "text-purple-600",
        deptCount: 4,
    },
    {
        id: 7,
        name: "Arts",
        description: "English, History, Philosophy, Theatre Arts, and Linguistics.",
        icon: Palette,
        slug: "arts",
        bg: "bg-yellow-500/10",
        text: "text-yellow-600",
        deptCount: 9,
    },
    {
        id: 8,
        name: "Social Sciences",
        description: "Economics, Political Science, Psychology, and Sociology.",
        icon: Building2,
        slug: "social-sciences",
        bg: "bg-pink-500/10",
        text: "text-pink-600",
        deptCount: 6,
    },
    {
        id: 9,
        name: "Agriculture",
        description: "Crop Science, Animal Science, and Food Science.",
        icon: Leaf,
        slug: "agriculture",
        bg: "bg-lime-500/10",
        text: "text-lime-600",
        deptCount: 7,
    },
    {
        id: 10,
        name: "Education",
        description: "Arts Education, Science Education, and Social Science Education.",
        icon: GraduationCap,
        slug: "education",
        bg: "bg-cyan-500/10",
        text: "text-cyan-600",
        deptCount: 5,
    },
    {
        id: 11,
        name: "Business Administration",
        description: "Accountancy, Banking & Finance, Management, and Marketing.",
        icon: Scale, // Using Scale as a proxy for balance/business
        slug: "business",
        bg: "bg-indigo-500/10",
        text: "text-indigo-600",
        deptCount: 4,
    },
    {
        id: 12,
        name: "Environmental Studies",
        description: "Architecture, Estate Management, and Surveying.",
        icon: Cog,
        slug: "environmental",
        bg: "bg-stone-500/10",
        text: "text-stone-600",
        deptCount: 5,
    },
]

export default function FacultiesPage() {
    const [searchQuery, setSearchQuery] = useState("")

    const filteredFaculties = FACULTIES.filter(faculty =>
        faculty.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faculty.description.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className="flex min-h-screen flex-col bg-background font-sans text-foreground selection:bg-primary selection:text-primary-foreground">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-12 md:px-6">
                <div className="flex flex-col items-center text-center space-y-4 mb-12">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                        Browse by Faculty
                    </h1>
                    <p className="max-w-[700px] text-muted-foreground md:text-xl">
                        Find textbooks tailored to your specific field of study. Select your faculty to get started.
                    </p>

                    <div className="w-full max-w-md relative mt-4">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <input
                            type="search"
                            placeholder="Search for your faculty..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-full border border-input bg-background pl-10 pr-4 py-2.5 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 shadow-sm"
                        />
                    </div>
                </div>

                {filteredFaculties.length > 0 ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filteredFaculties.map((faculty) => (
                            <Link key={faculty.id} href={`/textbooks?department=${faculty.name}`}>
                                <Card className="h-full transition-all hover:-translate-y-1 hover:shadow-lg border-muted hover:border-primary/50 cursor-pointer">
                                    <CardHeader className="flex flex-row items-center gap-4 pb-2">
                                        <div className={`p-3 rounded-xl ${faculty.bg} ${faculty.text}`}>
                                            <faculty.icon className="w-6 h-6" />
                                        </div>
                                        <div className="flex flex-col">
                                            <CardTitle className="text-lg font-bold line-clamp-1">{faculty.name}</CardTitle>
                                            <span className="text-xs text-muted-foreground font-medium">{faculty.deptCount} Departments</span>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="line-clamp-2 text-sm">
                                            {faculty.description}
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="bg-muted rounded-full p-6 mb-4">
                            <Search className="h-10 w-10 text-muted-foreground" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">No faculties found</h3>
                        <p className="text-muted-foreground text-center max-w-sm">
                            We couldn't find any faculty matching "{searchQuery}". Try searching for something else.
                        </p>
                        <Button
                            variant="link"
                            onClick={() => setSearchQuery("")}
                            className="mt-4 text-primary"
                        >
                            View all faculties
                        </Button>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    )
}
