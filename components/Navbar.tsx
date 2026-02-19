'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, ShoppingCart, User, Menu, X, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/context/CartContext'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
    const { totalItems } = useCart()

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="p-1 rounded-lg">
                                <Image src="/images/logo.png" alt="UNN Bookshop Logo" width={32} height={32} className="h-8 w-8 object-contain" />
                            </div>
                            <span className="hidden font-bold sm:inline-block text-xl text-primary">
                                UNN Bookshop
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Search */}
                    <div className="hidden md:flex flex-1 items-center justify-center px-6 max-w-md mx-auto">
                        <div className="relative w-full">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <input
                                type="search"
                                placeholder="Search by title, author, or ISBN..."
                                className="w-full rounded-full bg-muted/50 pl-9 pr-4 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all hover:bg-muted"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <nav className="hidden md:flex items-center gap-6">
                            <Link href="/textbooks" className="text-sm font-medium hover:text-primary transition-colors">
                                Textbooks
                            </Link>
                            <Link href="/faculties" className="text-sm font-medium hover:text-primary transition-colors">
                                Faculties
                            </Link>
                            <Link href="/past-questions" className="text-sm font-medium hover:text-primary transition-colors">
                                Past Questions
                            </Link>
                        </nav>

                        <div className="flex items-center gap-2">
                            <Link href="/cart">
                                <Button variant="ghost" size="icon" className="relative hover:bg-muted/60">
                                    <ShoppingCart className="h-5 w-5" />
                                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-secondary-foreground shadow-sm">
                                        {totalItems}
                                    </span>
                                    <span className="sr-only">Cart</span>
                                </Button>
                            </Link>

                            <div className="relative">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="hover:bg-muted/60"
                                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                >
                                    <User className="h-5 w-5" />
                                    <span className="sr-only">Account</span>
                                </Button>

                                {isUserMenuOpen && (
                                    <div className="absolute right-0 top-full mt-2 w-48 rounded-md border bg-popover p-1 shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2">
                                        <div className="grid gap-1">
                                            <Link
                                                href="/login/student"
                                                className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                onClick={() => setIsUserMenuOpen(false)}
                                            >
                                                Student Login
                                            </Link>
                                            <Link
                                                href="/login/admin"
                                                className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                onClick={() => setIsUserMenuOpen(false)}
                                            >
                                                Admin Login
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <Button
                                variant="ghost"
                                size="icon"
                                className="md:hidden"
                                onClick={() => setIsOpen(!isOpen)}
                            >
                                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden border-t py-4 animate-in slide-in-from-top-1 fade-in-0 duration-200">
                        <div className="space-y-4 px-2">
                            <div className="mb-4">
                                <div className="relative">
                                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <input
                                        type="search"
                                        placeholder="Search books..."
                                        className="w-full rounded-md bg-muted px-9 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                            </div>
                            <nav className="flex flex-col space-y-3">
                                <Link
                                    href="/textbooks"
                                    className="flex items-center px-2 py-1 text-sm font-medium hover:text-primary transition-colors"
                                >
                                    Textbooks
                                </Link>
                                <Link
                                    href="/faculties"
                                    className="flex items-center px-2 py-1 text-sm font-medium hover:text-primary transition-colors"
                                >
                                    Faculties
                                </Link>
                                <Link
                                    href="/past-questions"
                                    className="flex items-center px-2 py-1 text-sm font-medium hover:text-primary transition-colors"
                                >
                                    Past Questions
                                </Link>
                                <Link
                                    href="/merch"
                                    className="flex items-center px-2 py-1 text-sm font-medium hover:text-primary transition-colors"
                                >
                                    UNN Merchandise
                                </Link>
                            </nav>
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}
