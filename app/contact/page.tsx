import Image from "next/image";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-linear-to-br from-gray-900 via-gray-800 to-red-900 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                            Reach out to us for inquiries, quotes, or to discuss your manufacturing needs. Our team is
                            ready to assist you.
                        </p>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-8">Get In Touch</h2>

                        <div className="space-y-8">
                            <div className="flex items-start">
                                <div className="shrink-0 bg-red-100 p-3 rounded-lg">
                                    <Phone className="w-6 h-6 text-red-600" />
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-gray-900">Phone</h3>
                                    <p className="text-gray-600 mt-1">+62 21 1234 5678</p>
                                    <p className="text-gray-600">+62 21 8765 4321</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="shrink-0 bg-red-100 p-3 rounded-lg">
                                    <Mail className="w-6 h-6 text-red-600" />
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-gray-900">Email</h3>
                                    <p className="text-gray-600 mt-1">info@systemaprecision.com</p>
                                    <p className="text-gray-600">sales@systemaprecision.com</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="shrink-0 bg-red-100 p-3 rounded-lg">
                                    <MapPin className="w-6 h-6 text-red-600" />
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-gray-900">Address</h3>
                                    <p className="text-gray-600 mt-1">Jl. Industri Raya No. 123</p>
                                    <p className="text-gray-600">Bekasi, West Java 17510</p>
                                    <p className="text-gray-600">Indonesia</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="shrink-0 bg-red-100 p-3 rounded-lg">
                                    <Clock className="w-6 h-6 text-red-600" />
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-semibold text-gray-900">Business Hours</h3>
                                    <p className="text-gray-600 mt-1">Monday - Friday: 8:00 AM - 5:00 PM</p>
                                    <p className="text-gray-600">Saturday: 8:00 AM - 12:00 PM</p>
                                    <p className="text-gray-600">Sunday: Closed</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">Visit Our Facility</h3>
                            <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                                <Image
                                    src="https://garudametalindo.co.id/id/images2/facilities_5.jpg"
                                    alt="PT Systema Precision Location"
                                    width={600}
                                    height={400}
                                    className="w-full h-full object-cover rounded-lg"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-lg shadow-md">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                    Full Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                    placeholder="Enter your full name"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                    Email Address <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                    placeholder="Enter your email"
                                />
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                    placeholder="Enter your phone number"
                                />
                            </div>

                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                                    Subject <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                    placeholder="What is this regarding?"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                    Message <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                    placeholder="Please describe your inquiry or request"></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center">
                                <Send className="w-5 h-5 mr-2" />
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="mt-20">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">What services do you offer?</h3>
                            <p className="text-gray-600">
                                We specialize in CNC machining, metal stamping, and hot forging services for both
                                automotive and non-automotive applications. Our capabilities include precision
                                components, custom manufacturing, and prototyping.
                            </p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                What materials do you work with?
                            </h3>
                            <p className="text-gray-600">
                                We work with various materials including carbon steel, stainless steel, aluminum alloys,
                                and other ferrous and non-ferrous metals. We can also work with specific materials based
                                on your requirements.
                            </p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                What is your typical lead time?
                            </h3>
                            <p className="text-gray-600">
                                Lead times vary depending on the complexity and volume of the order. Standard orders
                                typically take 2-4 weeks, while custom projects may require additional time. We provide
                                specific timelines during the quotation process.
                            </p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                Do you provide international shipping?
                            </h3>
                            <p className="text-gray-600">
                                Yes, we provide international shipping services and have experience shipping products
                                worldwide. We work with reliable logistics partners to ensure safe and timely delivery
                                of your orders.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
