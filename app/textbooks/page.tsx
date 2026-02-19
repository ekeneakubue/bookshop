'use client'

import { useState } from 'react'
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { ShoppingCart, Filter, X, ChevronDown } from "lucide-react"

// Mock Data
const ALL_BOOKS = [
    {
        id: 1,
        title: "University Physics",
        author: "Prof. Nweke",
        price: 3500,
        cover: "https://placehold.co/400x600/047857/ffffff?text=Physics",
        department: "Physical Sciences",
        level: "100L",
        isNew: true,
    },
    {
        id: 2,
        title: "Introduction to Sociology",
        author: "Dr. Chioma",
        price: 2800,
        cover: "https://placehold.co/400x600/fbbf24/1e293b?text=Sociology",
        department: "Social Sciences",
        level: "100L",
    },
    {
        id: 3,
        title: "Use of English (GSP 101)",
        author: "GS Unit",
        price: 1500,
        cover: "https://placehold.co/400x600/1e293b/ffffff?text=GSP+101",
        department: "General Studies",
        level: "100L",
        isPopular: true,
    },
    {
        id: 4,
        title: "Engineering Mathematics",
        author: "Engr. Okafor",
        price: 4200,
        cover: "https://placehold.co/400x600/ef4444/ffffff?text=Maths",
        department: "Engineering",
        level: "200L",
    },
    {
        id: 5,
        title: "Medical Biochemistry",
        author: "Prof. Uche",
        price: 5500,
        cover: "https://placehold.co/400x600/10b981/ffffff?text=Biochem",
        department: "Medical Sciences",
        level: "300L",
    },
    {
        id: 6,
        title: "Nigerian Legal System",
        author: "Barr. Amadi",
        price: 4000,
        cover: "https://placehold.co/400x600/7f1d1d/ffffff?text=Law",
        department: "Law",
        level: "200L",
    },
    {
        id: 7,
        title: "Intro to Computer Science",
        author: "Dr. Ibrahim",
        price: 3200,
        cover: "https://placehold.co/400x600/2563eb/ffffff?text=CS+101",
        department: "Physical Sciences",
        level: "100L",
    },
    {
        id: 8,
        title: "Macroeconomics",
        author: "Prof. Soludo",
        price: 3800,
        cover: "https://placehold.co/400x600/d97706/ffffff?text=Econs",
        department: "Social Sciences",
        level: "200L",
    },
]

const DEPARTMENTS = ["All", "General Studies", "Physical Sciences", "Biological Sciences", "Engineering", "Medical Sciences", "Social Sciences", "Arts", "Law", "Education"]
const LEVELS = ["All", "100L", "200L", "300L", "400L", "500L"]

export default function TextbooksPage() {
    const [selectedDept, setSelectedDept] = useState("All")
    const [selectedLevel, setSelectedLevel] = useState("All")
    const [isFilterOpen, setIsFilterOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState("")

    // Filter Logic
    const filteredBooks = ALL_BOOKS.filter(book => {
        const matchDept = selectedDept === "All" || book.department === selectedDept
        const matchLevel = selectedLevel === "All" || book.level === selectedLevel
        const matchSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            book.author.toLowerCase().includes(searchQuery.toLowerCase())
        return matchDept && matchLevel && matchSearch
    })

    return (
        <div className="flex min-h-screen flex-col bg-background font-sans text-foreground selection:bg-primary selection:text-primary-foreground">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-8 md:px-6 md:py-12">
                <div className="flex flex-col md:flex-row gap-8">

                    {/* Mobile Filter Toggle */}
                    <div className="md:hidden flex justify-between items-center mb-4">
                        <h1 className="text-2xl font-bold">Textbooks</h1>
                        <Button variant="outline" size="sm" onClick={() => setIsFilterOpen(!isFilterOpen)}>
                            <Filter className="w-4 h-4 mr-2" /> Filters
                        </Button>
                    </div>

                    {/* Sidebar Filters */}
                    <aside className={`
            ${isFilterOpen ? 'fixed inset-0 z-50 bg-background p-6 overflow-y-auto' : 'hidden'}
            md:block md:w-64 md:sticky md:top-24 md:h-[calc(100vh-8rem)] md:overflow-y-auto md:bg-transparent md:p-0
          `}>
                        <div className="flex justify-between items-center md:hidden mb-6">
                            <h2 className="text-xl font-bold">Filters</h2>
                            <Button variant="ghost" size="icon" onClick={() => setIsFilterOpen(false)}>
                                <X className="w-5 h-5" />
                            </Button>
                        </div>

                        <div className="space-y-8">
                            {/* Department Filter */}
                            <div>
                                <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Department</h3>
                                <div className="space-y-2">
                                    {DEPARTMENTS.map((dept) => (
                                        <label key={dept} className="flex items-center space-x-2 cursor-pointer group">
                                            <div className={`
                        w-4 h-4 rounded border flex items-center justify-center transition-colors
                        ${selectedDept === dept ? 'bg-primary border-primary' : 'border-input group-hover:border-primary'}
                      `}>
                                                {selectedDept === dept && <div className="w-2 h-2 bg-primary-foreground rounded-full" />}
                                            </div>
                                            <input
                                                type="radio"
                                                name="department"
                                                className="hidden"
                                                checked={selectedDept === dept}
                                                onChange={() => setSelectedDept(dept)}
                                            />
                                            <span className={`text-sm ${selectedDept === dept ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                                                {dept}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Level Filter */}
                            <div>
                                <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Level</h3>
                                <div className="grid grid-cols-2 gap-2">
                                    {LEVELS.map((level) => (
                                        <button
                                            key={level}
                                            onClick={() => setSelectedLevel(level)}
                                            className={`
                        px-3 py-2 text-sm rounded-md border transition-all
                        ${selectedLevel === level
                                                    ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                                                    : 'bg-background hover:bg-muted border-input text-muted-foreground'}
                      `}
                                        >
                                            {level}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Apply Filters Button (Mobile Only) */}
                        <div className="mt-8 md:hidden">
                            <Button className="w-full" onClick={() => setIsFilterOpen(false)}>
                                Show {filteredBooks.length} Results
                            </Button>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1">
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                            <div className="hidden md:block">
                                <h1 className="text-3xl font-bold tracking-tight">All Textbooks</h1>
                                <p className="text-muted-foreground mt-1">
                                    Showing {filteredBooks.length} results
                                </p>
                            </div>

                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                <div className="relative flex-1 sm:w-64">
                                    <input
                                        type="search"
                                        placeholder="Search titles..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    />
                                </div>
                                <Button variant="outline" size="icon" className="shrink-0">
                                    <ChevronDown className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Book Grid */}
                        {filteredBooks.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {filteredBooks.map((book) => (
                                    <Card key={book.id} className="group overflow-hidden rounded-lg border bg-background shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
                                        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                                            <img
                                                src={book.cover}
                                                alt={book.title}
                                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                            {book.isNew && (
                                                <div className="absolute left-2 top-2 z-10 rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground shadow-sm">
                                                    New
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center gap-2">
                                                <Button size="sm" variant="secondary" className="translate-y-4 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 font-medium">
                                                    Quick View
                                                </Button>
                                            </div>
                                        </div>
                                        <CardContent className="p-4">
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">
                                                    {book.level}
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                    {book.department}
                                                </div>
                                            </div>
                                            <h3 className="line-clamp-2 text-base font-bold leading-tight text-foreground group-hover:text-primary transition-colors mb-1">
                                                {book.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground mb-3">
                                                {book.author}
                                            </p>

                                        </CardContent>
                                        <CardFooter className="flex items-center justify-between p-4 pt-0">
                                            <div className="text-lg font-bold text-foreground">
                                                ₦{book.price.toLocaleString()}
                                            </div>
                                            <Button size="sm" className="bg-primary hover:bg-primary/90 shadow-sm transition-all active:scale-95">
                                                <ShoppingCart className="mr-2 h-3.5 w-3.5" />
                                                Add
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="bg-muted rounded-full p-4 mb-4">
                                    <Filter className="h-8 w-8 text-muted-foreground" />
                                </div>
                                <h3 className="text-lg font-semibold">No books found</h3>
                                <p className="text-muted-foreground max-w-sm mt-2">
                                    Try adjusting your filters or search query to find what you're looking for.
                                </p>
                                <Button
                                    variant="link"
                                    onClick={() => {
                                        setSelectedDept("All")
                                        setSelectedLevel("All")
                                        setSearchQuery("")
                                    }}
                                    className="mt-4 text-primary"
                                >
                                    Clear all filters
                                </Button>
                            </div>
                        )}

                        {/* Pagination Placeholder */}
                        {filteredBooks.length > 0 && (
                            <div className="mt-12 flex justify-center gap-2">
                                <Button variant="outline" disabled>Previous</Button>
                                <Button variant="outline" className="bg-primary/5 border-primary text-primary">1</Button>
                                <Button variant="outline">2</Button>
                                <Button variant="outline">3</Button>
                                <Button variant="outline">Next</Button>
                            </div>
                        )}

                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
