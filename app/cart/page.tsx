'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Trash2, ArrowLeft, CreditCard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/context/CartContext'

export default function CartPage() {
    const { items, removeFromCart, totalPrice, clearCart } = useCart()

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 md:py-24">
                <div className="flex flex-col items-center justify-center text-center">
                    <div className="mb-6 rounded-full bg-muted p-6">
                        <CreditCard className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <h1 className="mb-2 text-2xl font-bold">Your cart is empty</h1>
                    <p className="mb-8 text-muted-foreground">
                        Looks like you haven't added any books yet.
                    </p>
                    <Button asChild>
                        <Link href="/">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Continue Shopping
                        </Link>
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <h1 className="mb-8 text-3xl font-bold">Shopping Cart</h1>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <div className="space-y-4">
                        {items.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-start gap-4 rounded-lg border bg-card p-4 shadow-sm"
                            >
                                <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                                    {item.image ? (
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
                                            No Img
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-1 flex-col justify-between">
                                    <div className="grid gap-1">
                                        <h3 className="font-semibold">{item.title}</h3>
                                        <p className="text-sm text-primary font-medium">
                                            ₦{item.price.toLocaleString()}
                                        </p>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <span>Qty: {item.quantity}</span>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 text-red-500 hover:text-red-600 hover:bg-red-50"
                                            onClick={() => removeFromCart(item.id)}
                                        >
                                            <Trash2 className="mr-2 h-4 w-4" />
                                            Remove
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 flex justify-end">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={clearCart}
                            className="text-muted-foreground"
                        >
                            Clear Cart
                        </Button>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <div className="rounded-lg border bg-card p-6 shadow-sm">
                        <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>

                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span>₦{totalPrice.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Shipping</span>
                                <span className="text-green-600 font-medium">Free</span>
                            </div>
                            <div className="border-t pt-4 mt-4">
                                <div className="flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span>₦{totalPrice.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>

                        <Button className="w-full mt-6" size="lg">
                            Proceed to Checkout
                            <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
                        </Button>

                        <p className="mt-4 text-xs text-center text-muted-foreground">
                            Secure checkout powered by Paystack
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
