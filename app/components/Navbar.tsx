/* eslint-disable @typescript-eslint/no-explicit-any */
// app/components/Navbar.jsx
"use client";

import React from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Loader2 } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
    const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
    const [isLoading, setIsLoading] = React.useState(false);

    const isActive = (path: any) => {
        if (path === "/") return pathname === "/";
        return pathname.startsWith(path);
    };

    React.useEffect(() => {
        // Simulate loading when route changes
        setIsLoading(true);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 300);

        return () => clearTimeout(timer);
    }, [pathname]);

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <div className="text-2xl font-bold text-gray-900">
                            PT. Systema <span className="text-red-600">Precision</span>
                        </div>
                    </div>

                    <nav className="hidden md:flex space-x-8">
                        {isLoading ? (
                            <div className="flex space-x-8 items-center">
                                <div className="h-4 bg-gray-200 rounded w-12 animate-pulse"></div>
                                <div className="h-4 bg-gray-200 rounded w-16 animate-pulse"></div>
                                <div className="h-4 bg-gray-200 rounded w-12 animate-pulse"></div>
                                <div className="h-4 bg-gray-200 rounded w-16 animate-pulse"></div>
                            </div>
                        ) : (
                            <>
                                <Link
                                    href="/"
                                    className={`transition-colors ${
                                        isActive("/") ? "text-red-600 font-medium" : "text-gray-900 hover:text-red-600"
                                    }`}>
                                    Home
                                </Link>
                                <div
                                    className="relative"
                                    onMouseEnter={() => setActiveDropdown("products")}
                                    onMouseLeave={() => setActiveDropdown(null)}>
                                    <button
                                        className={`flex items-center space-x-1 transition-colors ${
                                            isActive("/products")
                                                ? "text-red-600 font-medium"
                                                : "text-gray-900 hover:text-red-600"
                                        }`}>
                                        <span>Products</span>
                                        <ChevronDown className="w-4 h-4" />
                                    </button>
                                    {activeDropdown === "products" && (
                                        <div className="absolute top-full left-0 bg-white shadow-lg rounded-md py-2 min-w-48 z-50">
                                            <Link
                                                href="/products#automotive"
                                                className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                                                Automotive Parts
                                            </Link>
                                            <Link
                                                href="/products#non-automotive"
                                                className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                                                Non-Automotive Parts
                                            </Link>
                                        </div>
                                    )}
                                </div>
                                <Link
                                    href="/about"
                                    className={`transition-colors ${
                                        isActive("/about")
                                            ? "text-red-600 font-medium"
                                            : "text-gray-900 hover:text-red-600"
                                    }`}>
                                    About
                                </Link>
                                <Link
                                    href="/contact"
                                    className={`transition-colors ${
                                        isActive("/contact")
                                            ? "text-red-600 font-medium"
                                            : "text-gray-900 hover:text-red-600"
                                    }`}>
                                    Contact
                                </Link>
                            </>
                        )}
                    </nav>

                    <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {mobileMenuOpen && (
                    <div className="md:hidden py-4 border-t">
                        <nav className="flex flex-col space-y-4">
                            {isLoading ? (
                                <>
                                    <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                                    <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                                    <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                                    <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/"
                                        className={`${
                                            isActive("/")
                                                ? "text-red-600 font-medium"
                                                : "text-gray-900 hover:text-red-600"
                                        }`}
                                        onClick={() => setMobileMenuOpen(false)}>
                                        Home
                                    </Link>
                                    <button
                                        className={`text-left ${
                                            isActive("/products")
                                                ? "text-red-600 font-medium"
                                                : "text-gray-900 hover:text-red-600"
                                        }`}
                                        onClick={() =>
                                            setActiveDropdown(activeDropdown === "products" ? null : "products")
                                        }>
                                        Products
                                    </button>
                                    {activeDropdown === "products" && (
                                        <div className="pl-4 space-y-2">
                                            <Link
                                                href="/products#automotive"
                                                className="block text-gray-700 hover:text-red-600"
                                                onClick={() => setMobileMenuOpen(false)}>
                                                Automotive Parts
                                            </Link>
                                            <Link
                                                href="/products#non-automotive"
                                                className="block text-gray-700 hover:text-red-600"
                                                onClick={() => setMobileMenuOpen(false)}>
                                                Non-Automotive Parts
                                            </Link>
                                        </div>
                                    )}
                                    <Link
                                        href="/about"
                                        className={`${
                                            isActive("/about")
                                                ? "text-red-600 font-medium"
                                                : "text-gray-900 hover:text-red-600"
                                        }`}
                                        onClick={() => setMobileMenuOpen(false)}>
                                        About
                                    </Link>
                                    <Link
                                        href="/contact"
                                        className={`${
                                            isActive("/contact")
                                                ? "text-red-600 font-medium"
                                                : "text-gray-900 hover:text-red-600"
                                        }`}
                                        onClick={() => setMobileMenuOpen(false)}>
                                        Contact
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}
