"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Shield, Award, Factory } from "lucide-react";

const products = [
    {
        id: 1,
        name: "Stay Com Muffler",
        material: "SPHC PO",
        process: "Stamping, Welding",
        category: "automotive",
        image: "https://ueeshop.ly200-cdn.com/u_file/UPAW/UPAW530/2304/products/26/928f524d61.png",
    },
    {
        id: 2,
        name: "Hot Forged Nut",
        material: "Carbon Steel Bar",
        process: "Hot Forging, CNC",
        category: "automotive",
        image: "https://top3dshop.com/image/catalog/blog/3d_printing_car_parts/3d_printing_car_parts_image1.jpg",
    },
    {
        id: 3,
        name: "LPG Tank Neck Ring",
        material: "Carbon Steel",
        process: "CNC Machining",
        category: "non-automotive",
        image: "https://4.imimg.com/data4/XY/KY/MY-3186356/aluminum-brackets-500x500.jpg",
    },
];

const stats = [
    { value: "2005", label: "Founded" },
    { value: "500+", label: "Projects Completed" },
    { value: "100+", label: "Skilled Workers" },
    { value: "99.9%", label: "Quality Rate" },
];

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-linear-to-br from-gray-900 via-gray-800 to-red-900 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                                Precision <span className="text-red-400">Manufacturing</span> Excellence
                            </h1>
                            <p className="text-xl text-gray-300 mb-8">
                                Leading provider of CNC machining, metal stamping, and hot forging services for
                                automotive and industrial applications.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    href="/contact"
                                    className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-semibold transition-colors">
                                    Get Quote
                                </Link>
                                <Link
                                    href="/products"
                                    className="border border-white hover:bg-white hover:text-gray-900 px-8 py-3 rounded-lg font-semibold transition-colors">
                                    View Products
                                </Link>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="bg-gray-700 rounded-lg p-8">
                                <Image
                                    src="https://images.bisnis.com/posts/2023/05/02/1651942/jenis_perusahaan_istockphoto.jpg"
                                    alt="Precision manufacturing equipment"
                                    width={600}
                                    height={400}
                                    className="w-full h-auto rounded-lg"
                                    fetchPriority="high"
                                    loading="eager"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-4xl font-bold text-red-600 mb-2">{stat.value}</div>
                                <div className="text-gray-600">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold text-gray-900 mb-6">About PT. Systema Precision</h2>
                            <p className="text-lg text-gray-600 mb-6">
                                Founded in 2005, PT. Systema Precision has evolved into a leading manufacturer of
                                precision metal components, specializing in CNC machining, metal stamping, and hot
                                forging processes.
                            </p>
                            <p className="text-lg text-gray-600 mb-8">
                                Our commitment to quality, innovation, and customer satisfaction has made us a trusted
                                partner for automotive and industrial manufacturers across Indonesia.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center">
                                    <Shield className="w-5 h-5 text-red-600 mr-3" />
                                    <span className="text-gray-700">ISO 9001:2015 Certified Quality Management</span>
                                </div>
                                <div className="flex items-center">
                                    <Award className="w-5 h-5 text-red-600 mr-3" />
                                    <span className="text-gray-700">Quality Excellence in Manufacturing</span>
                                </div>
                                <div className="flex items-center">
                                    <Factory className="w-5 h-5 text-red-600 mr-3" />
                                    <span className="text-gray-700">Advanced Manufacturing Technology</span>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <Image
                                src="https://img.harianjogja.com/posts/2023/06/10/1138188/perusahaan-ilustrasi-freepik.jpg"
                                alt="About PT Systema Precision"
                                width={600}
                                height={400}
                                className="w-full h-auto rounded-lg"
                                fetchPriority="high"
                                loading="eager"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Products</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            High-precision components manufactured using advanced CNC machining, metal stamping, and hot
                            forging technologies.
                        </p>
                    </div>

                    <div className="space-y-16">
                        {/* Automotive Parts */}
                        <div id="automotive">
                            <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
                                <Car className="w-8 h-8 text-red-600 mr-3" />
                                Automotive Parts
                            </h3>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {products
                                    .filter((p) => p.category === "automotive")
                                    .map((product) => (
                                        <div
                                            key={product.id}
                                            className="bg-gray-50 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                            <Image
                                                src={
                                                    product.image ||
                                                    `https://ueeshop.ly200-cdn.com/u_file/UPAW/UPAW530/2304/products/26/${product.name.replace(
                                                        /\s+/g,
                                                        "+",
                                                    )}`
                                                }
                                                alt={product.name}
                                                width={400}
                                                height={300}
                                                className="w-full h-48 object-cover"
                                            />
                                            <div className="p-6">
                                                <h4 className="text-xl font-semibold text-gray-900 mb-2">
                                                    {product.name}
                                                </h4>
                                                <div className="space-y-2 text-sm text-gray-600">
                                                    <div>
                                                        <span className="font-medium">Material:</span>{" "}
                                                        {product.material}
                                                    </div>
                                                    <div>
                                                        <span className="font-medium">Process:</span> {product.process}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </div>

                        {/* Non-Automotive Parts */}
                        <div id="non-automotive" className="pt-12 border-t">
                            <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
                                <Wrench className="w-8 h-8 text-red-600 mr-3" />
                                Non-Automotive Parts
                            </h3>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {products
                                    .filter((p) => p.category === "non-automotive")
                                    .map((product) => (
                                        <div
                                            key={product.id}
                                            className="bg-gray-50 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                            <Image
                                                src={
                                                    product.image ||
                                                    `https://placehold.co/400x300/e5e7eb/374151?text=${product.name.replace(
                                                        /\s+/g,
                                                        "+",
                                                    )}`
                                                }
                                                alt={product.name}
                                                width={400}
                                                height={300}
                                                className="w-full h-48 object-cover"
                                            />
                                            <div className="p-6">
                                                <h4 className="text-xl font-semibold text-gray-900 mb-2">
                                                    {product.name}
                                                </h4>
                                                <div className="space-y-2 text-sm text-gray-600">
                                                    <div>
                                                        <span className="font-medium">Material:</span>{" "}
                                                        {product.material}
                                                    </div>
                                                    <div>
                                                        <span className="font-medium">Process:</span> {product.process}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-20 bg-gray-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
                            <p className="text-xl text-gray-300 mb-8">
                                Ready to start your project? Contact us today for a quote or consultation.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center">
                                    <Phone className="w-5 h-5 text-red-400 mr-3" />
                                    <span>+62 21 1234 5678</span>
                                </div>
                                <div className="flex items-center">
                                    <Mail className="w-5 h-5 text-red-400 mr-3" />
                                    <span>info@systemaprecision.com</span>
                                </div>
                                <div className="flex items-center">
                                    <MapPin className="w-5 h-5 text-red-400 mr-3" />
                                    <span>Jl. Industri Raya No. 123, Bekasi, West Java, Indonesia</span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gray-800 p-8 rounded-lg">
                            <form className="space-y-6">
                                <div>
                                    <label htmlFor="contact-name" className="block text-sm font-medium mb-2">
                                        Name
                                    </label>
                                    <input
                                        id="contact-name"
                                        name="name"
                                        type="text"
                                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                        placeholder="Enter your name"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contact-email" className="block text-sm font-medium mb-2">
                                        Email
                                    </label>
                                    <input
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                        placeholder="Enter your email"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contact-message" className="block text-sm font-medium mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        rows={4}
                                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                        placeholder="Enter your message"></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-semibold transition-colors">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

// Additional icons needed for the design
const Car = ({ className }: { className: string }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.85 7h10.29l1.08 3.11H5.77L6.85 7zM19 17H5v-5h14v5z" />
        <circle cx="7.5" cy="14.5" r="1.5" />
        <circle cx="16.5" cy="14.5" r="1.5" />
    </svg>
);

const Wrench = ({ className }: { className: string }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.7 7.1 1.2 10.1 3.2 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z" />
    </svg>
);
