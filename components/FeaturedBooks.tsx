'use client'

import { ShoppingCart } from "lucide-react"
import { useCart } from "@/context/CartContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"

const books = [
    {
        id: 1,
        title: "University Physics",
        author: "Prof. Nweke",
        price: 3500,
        cover: "https://placehold.co/400x600/047857/ffffff?text=Physics",
        department: "Physics",
        isNew: true,
    },
    {
        id: 2,
        title: "Introduction to Sociology",
        author: "Dr. Chioma",
        price: 2800,
        cover: "https://placehold.co/400x600/fbbf24/1e293b?text=Sociology",
        department: "Social Sciences",
    },
    {
        id: 3,
        title: "Use of English (GSP 101)",
        author: "GS Unit",
        price: 1500,
        cover: "https://placehold.co/400x600/1e293b/ffffff?text=GSP+101",
        department: "General Studies",
        isPopular: true,
    },
    {
        id: 4,
        title: "Engineering Mathematics",
        author: "Engr. Okafor",
        price: 4200,
        cover: "https://placehold.co/400x600/ef4444/ffffff?text=Maths",
        department: "Engineering",
    },
]

export default function FeaturedBooks() {
    const { addToCart } = useCart()

    return (
        <section className="py-16 md:py-24">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="mb-10 flex flex-col items-center justify-between gap-4 md:flex-row">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">Trending Textbooks</h2>
                        <p className="text-muted-foreground mt-2">
                            Most purchased books by students this week.
                        </p>
                    </div>
                    <Button variant="outline">View All Books</Button>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {books.map((book) => (
                        <Card key={book.id} className="group overflow-hidden rounded-lg border bg-background shadow-sm transition-all hover:shadow-xl">
                            <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                                {/* Use Image component directly for Next.js optimization */}
                                <img
                                    src={book.cover}
                                    alt={book.title}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                {book.isNew && (
                                    <div className="absolute left-2 top-2 z-10 rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
                                        New
                                    </div>
                                )}
                                {book.isPopular && (
                                    <div className="absolute left-2 top-2 z-10 rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
                                        Popular
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center gap-2">
                                    <Button size="sm" variant="secondary" className="translate-y-4 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                                        Quick View
                                    </Button>
                                </div>
                            </div>
                            <CardContent className="p-4">
                                <div className="mb-2 text-xs font-medium text-muted-foreground">
                                    {book.department}
                                </div>
                                <h3 className="line-clamp-1 text-lg font-semibold leading-tight text-foreground group-hover:text-primary transition-colors">
                                    {book.title}
                                </h3>
                                <p className="line-clamp-1 text-sm text-muted-foreground">
                                    by {book.author}
                                </p>
                            </CardContent>
                            <CardFooter className="flex items-center justify-between p-4 pt-0">
                                <div className="text-lg font-bold text-primary">
                                    ₦{book.price.toLocaleString()}
                                </div>
                                <Button
                                    size="sm"
                                    className="bg-primary hover:bg-primary/90 shadow-sm"
                                    onClick={() => addToCart({
                                        id: book.id,
                                        title: book.title,
                                        price: book.price,
                                        image: book.cover,
                                    })}
                                >
                                    <ShoppingCart className="mr-2 h-4 w-4" />
                                    Add
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section >
    )
}
