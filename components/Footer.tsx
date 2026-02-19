import Link from "next/link"
import Image from "next/image"
import { BookOpen, Facebook, Twitter, Instagram, Linkedin, Send } from "lucide-react"

export default function Footer() {
    return (
        <footer className="bg-primary text-primary-foreground">
            <div className="container px-4 md:px-6 py-16 mx-auto">
                <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    <div className="flex flex-col gap-4">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="p-1 rounded-lg">
                                <Image src="/images/logo.png" alt="UNN Bookshop Logo" width={32} height={32} className="h-8 w-8 object-contain" />
                            </div>
                            <span className="hidden font-bold sm:inline-block text-xl">
                                UNN Bookshop
                            </span>
                        </Link>
                        <p className="text-sm text-white leading-relaxed">
                            Your one-stop shop for all academic resources at the University of Nigeria, Nsukka. Bringing knowledge closer to you.
                        </p>
                        <div className="flex items-center gap-4 text-white">
                            <Link href="#" className="hover:text-secondary transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="hover:text-secondary transition-colors">
                                <Twitter className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="hover:text-secondary transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="hover:text-secondary transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Categories
                        </h3>
                        <nav className="flex flex-col gap-2 text-sm text-gray-100">
                            <Link href="#" className="hover:text-secondary transition-colors">General Studies</Link>
                            <Link href="#" className="hover:text-secondary transition-colors">Sciences</Link>
                            <Link href="#" className="hover:text-secondary transition-colors">Arts & Social Sciences</Link>
                            <Link href="#" className="hover:text-secondary transition-colors">Engineering</Link>
                            <Link href="#" className="hover:text-secondary transition-colors">Medical Sciences</Link>
                        </nav>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Support
                        </h3>
                        <nav className="flex flex-col gap-2 text-sm text-gray-100">
                            <Link href="#" className="hover:text-secondary transition-colors">Help Center</Link>
                            <Link href="#" className="hover:text-secondary transition-colors">Delivery Information</Link>
                            <Link href="#" className="hover:text-secondary transition-colors">Return Policy</Link>
                            <Link href="#" className="hover:text-secondary transition-colors">Contact Us</Link>
                            <Link href="#" className="hover:text-secondary transition-colors">Campus Locations</Link>
                        </nav>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Stay Updated
                        </h3>
                        <p className="text-sm text-white">
                            Subscribe to get notified about new arrivals and student discounts.
                        </p>
                        <div className="flex flex-col gap-2">
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full rounded-md border border-white/30 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:border-transparent"
                                />
                                <button className="inline-flex items-center justify-center rounded-md bg-secondary p-2 text-secondary-foreground shadow-sm transition-colors hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                                    <Send className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 border-t border-white/20 pt-8 text-center text-sm text-white/90">
                    <p>© {new Date().getFullYear()} UNN Bookshop. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
