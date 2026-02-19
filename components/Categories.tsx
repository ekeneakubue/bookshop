import Link from "next/link"
import { BookOpen, GraduationCap, School, FileText, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const categories = [
    {
        title: "General Studies (GS)",
        description: "Compulsory GS textbooks for all years.",
        icon: BookOpen,
        href: "/categories/gs",
        color: "bg-blue-500/10 text-blue-600",
    },
    {
        title: "Faculty Books",
        description: "Browse books by your faculty requirements.",
        icon: School,
        href: "/categories/faculty",
        color: "bg-primary/10 text-primary",
    },
    {
        title: "Departmental",
        description: "Specialized texts for your specific department.",
        icon: GraduationCap,
        href: "/categories/departmental",
        color: "bg-secondary/10 text-secondary-foreground",
    },
    {
        title: "Past Questions",
        description: "Prepare for exams with past question papers.",
        icon: FileText,
        href: "/categories/past-questions",
        color: "bg-purple-500/10 text-purple-600",
    },
]

export default function Categories() {
    return (
        <section className="py-16 bg-muted/30">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center md:gap-8 mb-10">
                    <div className="space-y-1">
                        <h2 className="text-3xl font-bold tracking-tight">Browse Categories</h2>
                        <p className="text-muted-foreground">
                            Find exactly what you need for your academic journey.
                        </p>
                    </div>
                    <Link
                        href="/categories"
                        className="group flex items-center text-sm font-medium text-primary hover:underline"
                    >
                        View all categories
                        <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {categories.map((category) => (
                        <Link key={category.title} href={category.href}>
                            <Card className="h-full transition-all hover:shadow-lg hover:-translate-y-1 hover:border-primary/20">
                                <CardHeader>
                                    <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${category.color}`}>
                                        <category.icon className="h-6 w-6" />
                                    </div>
                                    <CardTitle className="line-clamp-1">{category.title}</CardTitle>
                                    <CardDescription className="line-clamp-2">
                                        {category.description}
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
