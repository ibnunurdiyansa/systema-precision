import Link from "next/link";
import Image from "next/image";
import { Users, Award, Factory, Shield, CheckCircle } from "lucide-react";

export default function AboutPage() {
    const values = [
        {
            icon: <Shield className="w-8 h-8 text-red-600" />,
            title: "Quality First",
            description:
                "We maintain the highest quality standards in every product we manufacture, ensuring reliability and customer satisfaction.",
        },
        {
            icon: <Factory className="w-8 h-8 text-red-600" />,
            title: "Advanced Technology",
            description:
                "Utilizing state-of-the-art CNC machining, metal stamping, and hot forging equipment for precision manufacturing.",
        },
        {
            icon: <Users className="w-8 h-8 text-red-600" />,
            title: "Expert Team",
            description:
                "Our skilled workforce combines decades of experience with continuous training in modern manufacturing techniques.",
        },
        {
            icon: <Award className="w-8 h-8 text-red-600" />,
            title: "Continuous Improvement",
            description:
                "We constantly innovate and improve our processes to meet evolving customer needs and industry standards.",
        },
    ];

    const milestones = [
        { year: "2005", event: "Company founded with focus on precision metal components" },
        { year: "2008", event: "ISO 9001:2008 certification achieved" },
        { year: "2012", event: "Expanded facility to accommodate automotive industry demand" },
        { year: "2016", event: "Upgraded to ISO 9001:2015 certification" },
        { year: "2020", event: "Implemented advanced CNC machining capabilities" },
        { year: "2024", event: "Achieved 500+ successful projects with global clients" },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-linear-to-br from-gray-900 via-gray-800 to-red-900 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">About PT. Systema Precision</h1>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                            A leading manufacturer of precision metal components with over 20 years of experience in CNC
                            machining, metal stamping, and hot forging.
                        </p>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Company Overview */}
                <section className="mb-16">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
                            <p className="text-lg text-gray-600 mb-6">
                                Founded in 2005, PT. Systema Precision has evolved from a small precision parts
                                manufacturer into a trusted partner for automotive and industrial companies across
                                Indonesia and beyond.
                            </p>
                            <p className="text-lg text-gray-600 mb-8">
                                Our commitment to quality, innovation, and customer satisfaction has driven our growth
                                and success in the competitive manufacturing industry. We specialize in CNC machining,
                                metal stamping, and hot forging processes to deliver high-precision components for
                                diverse applications.
                            </p>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="text-center p-4 bg-gray-50 rounded-lg">
                                    <div className="text-3xl font-bold text-red-600 mb-2">20+</div>
                                    <div className="text-gray-600">Years Experience</div>
                                </div>
                                <div className="text-center p-4 bg-gray-50 rounded-lg">
                                    <div className="text-3xl font-bold text-red-600 mb-2">500+</div>
                                    <div className="text-gray-600">Projects Completed</div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <Image
                                src="https://img.harianjogja.com/posts/2023/06/10/1138188/perusahaan-ilustrasi-freepik.jpg"
                                alt="About PT Systema Precision"
                                width={600}
                                height={400}
                                className="w-full h-auto rounded-lg shadow-lg"
                            />
                        </div>
                    </div>
                </section>

                {/* Mission & Vision */}
                <section className="mb-16">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="bg-white p-8 rounded-lg shadow-md">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <CheckCircle className="w-5 h-5 text-red-600 mt-1 mr-3 shrink-0" />
                                    <span className="text-gray-600">
                                        Provide high-quality products with competitive pricing
                                    </span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle className="w-5 h-5 text-red-600 mt-1 mr-3 shrink-0" />
                                    <span className="text-gray-600">
                                        Continuously develop manufacturing technology and processes
                                    </span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle className="w-5 h-5 text-red-600 mt-1 mr-3 shrink-0" />
                                    <span className="text-gray-600">
                                        Improve human resources through training and development
                                    </span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle className="w-5 h-5 text-red-600 mt-1 mr-3 shrink-0" />
                                    <span className="text-gray-600">
                                        Maintain a harmonious work environment for all employees
                                    </span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-md">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>

                            <p className="text-gray-600 mt-4">
                                To become a national-scale manufacturing and metal processing service company for both
                                ferrous and non-ferrous metals, recognized for our quality, innovation, and reliability.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Core Values</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                                <div className="flex justify-center mb-4">{value.icon}</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                                <p className="text-gray-600">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Milestones */}
                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Company Milestones</h2>
                    <div className="relative">
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-red-200 transform -translate-x-1/2"></div>
                        {milestones.map((milestone, index) => (
                            <div
                                key={index}
                                className={`relative flex items-center mb-8 ${
                                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                }`}>
                                <div className="hidden md:block md:w-1/2"></div>
                                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-red-600 rounded-full transform -translate-x-1/2"></div>
                                <div
                                    className={`md:w-1/2 p-6 ${
                                        index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"
                                    }`}>
                                    <div className="inline-block bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-2">
                                        {milestone.year}
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900">{milestone.event}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Certifications */}
                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Certifications</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-lg shadow-md text-center">
                            <div className="text-4xl font-bold text-red-600 mb-2">ISO 9001:2015</div>
                            <p className="text-gray-600">Quality Management System</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md text-center">
                            <div className="text-4xl font-bold text-red-600 mb-2">ISO 14001</div>
                            <p className="text-gray-600">Environmental Management</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md text-center">
                            <div className="text-4xl font-bold text-red-600 mb-2">OHSAS 18001</div>
                            <p className="text-gray-600">Occupational Health & Safety</p>
                        </div>
                    </div>
                </section>
            </div>

            {/* CTA Section */}
            <section className="bg-gray-900 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-4">Ready to Partner With Us?</h2>
                    <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                        Discover how our precision manufacturing capabilities can support your next project.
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
