import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Car, Wrench } from "lucide-react";

const products = [
    {
        id: 1,
        name: "Stay Com Muffler",
        material: "SPHC PO",
        process: "Stamping, Welding",
        category: "automotive",
        image: "https://ueeshop.ly200-cdn.com/u_file/UPAW/UPAW530/2304/products/26/928f524d61.png",
        description: "High-quality muffler component for automotive exhaust systems with precise fit and finish.",
    },
    {
        id: 2,
        name: "Hot Forged Nut",
        material: "Carbon Steel Bar",
        process: "Hot Forging, CNC",
        category: "automotive",
        image: "https://top3dshop.com/image/catalog/blog/3d_printing_car_parts/3d_printing_car_parts_image1.jpg",
        description:
            "Precision-engineered automotive nuts manufactured using hot forging technology for superior strength.",
    },
    {
        id: 3,
        name: "LPG Tank Neck Ring",
        material: "Carbon Steel",
        process: "CNC Machining",
        category: "non-automotive",
        image: "https://4.imimg.com/data4/XY/KY/MY-3186356/aluminum-brackets-500x500.jpg",
        description: "Critical safety component for LPG tanks with precise threading and dimensional accuracy.",
    },
    {
        id: 4,
        name: "Engine Mount Bracket",
        material: "Aluminum Alloy",
        process: "CNC Machining",
        category: "automotive",
        image: "http://hndautomotiveparts.com/cdn/shop/products/MB2740182201a_grande.jpg?v=1660203485",
        description: "Durable engine mounting solution designed for optimal vibration dampening and stability.",
    },
    {
        id: 5,
        name: "Industrial Gear Component",
        material: "Stainless Steel",
        process: "CNC Machining, Heat Treatment",
        category: "non-automotive",
        image: "https://www.cyner.com/images/banner-2.png",
        description: "Precision gear component for heavy industrial applications with enhanced durability.",
    },
    {
        id: 6,
        name: "Suspension Arm",
        material: "High-Tensile Steel",
        process: "Stamping, CNC Machining",
        category: "automotive",
        image: "https://img.favpng.com/24/10/16/car-ball-joint-suspension-control-arm-automobile-repair-shop-png-favpng-AhAg76ibt9X88rTLY9bsqtNTn.jpg",
        description: "Critical suspension component engineered for maximum strength and precise handling.",
    },
];

export default function ProductsPage() {
    const automotiveProducts = products.filter((p) => p.category === "automotive");
    const nonAutomotiveProducts = products.filter((p) => p.category === "non-automotive");

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-linear-to-br from-gray-900 via-gray-800 to-red-900 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold mb-4">Our Products</h1>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                            High-precision components manufactured using advanced CNC machining, metal stamping, and hot
                            forging technologies.
                        </p>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Automotive Parts Section */}
                <section id="automotive" className="mb-16">
                    <div className="flex items-center mb-8">
                        <Car className="w-8 h-8 text-red-600 mr-3" />
                        <h2 className="text-3xl font-bold text-gray-900">Automotive Parts</h2>
                    </div>
                    <p className="text-lg text-gray-600 mb-8 max-w-3xl">
                        Precision-engineered components for automotive applications, manufactured to meet strict
                        industry standards and specifications.
                    </p>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {automotiveProducts.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                                <div className="h-48 bg-gray-200 relative">
                                    <Image
                                        src={
                                            product.image ||
                                            `https://placehold.co/400x300/e5e7eb/374151?text=${product.name.replace(
                                                /\s+/g,
                                                "+"
                                            )}`
                                        }
                                        alt={product.name}
                                        width={400}
                                        height={300}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                                    <p className="text-gray-600 mb-4">{product.description}</p>
                                    <div className="space-y-2 text-sm text-gray-600">
                                        <div>
                                            <span className="font-medium">Material:</span> {product.material}
                                        </div>
                                        <div>
                                            <span className="font-medium">Process:</span> {product.process}
                                        </div>
                                    </div>
                                    <Link
                                        href={`/contact`}
                                        className="mt-4 inline-flex items-center text-red-600 hover:text-red-700 font-medium">
                                        Request Quote <ChevronRight className="w-4 h-4 ml-1" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Non-Automotive Parts Section */}
                <section id="non-automotive" className="pt-12 border-t border-gray-200">
                    <div className="flex items-center mb-8">
                        <Wrench className="w-8 h-8 text-red-600 mr-3" />
                        <h2 className="text-3xl font-bold text-gray-900">Non-Automotive Parts</h2>
                    </div>
                    <p className="text-lg text-gray-600 mb-8 max-w-3xl">
                        Specialized components for industrial, commercial, and consumer applications requiring high
                        precision and reliability.
                    </p>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {nonAutomotiveProducts.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                                <div className="h-48 bg-gray-200 relative">
                                    <Image
                                        src={
                                            product.image ||
                                            `https://placehold.co/400x300/e5e7eb/374151?text=${product.name.replace(
                                                /\s+/g,
                                                "+"
                                            )}`
                                        }
                                        alt={product.name}
                                        width={400}
                                        height={300}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                                    <p className="text-gray-600 mb-4">{product.description}</p>
                                    <div className="space-y-2 text-sm text-gray-600">
                                        <div>
                                            <span className="font-medium">Material:</span> {product.material}
                                        </div>
                                        <div>
                                            <span className="font-medium">Process:</span> {product.process}
                                        </div>
                                    </div>
                                    <Link
                                        href={`/contact`}
                                        className="mt-4 inline-flex items-center text-red-600 hover:text-red-700 font-medium">
                                        Request Quote <ChevronRight className="w-4 h-4 ml-1" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* CTA Section */}
            <section className="bg-gray-900 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-4">Need Custom Manufacturing Solutions?</h2>
                    <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                        Our engineering team is ready to help you develop custom components for your specific
                        application.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-semibold transition-colors">
                        Contact Our Team
                    </Link>
                </div>
            </section>
        </div>
    );
}
