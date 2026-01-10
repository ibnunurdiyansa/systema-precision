import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "PT. Systema Precision - CNC Machining, Metal Stamping & Hot Forging",
    description:
        "Leading manufacturer of automotive and non-automotive metal components. Specializing in CNC machining, metal stamping, and hot forging services.",
    keywords:
        "CNC machining, metal stamping, hot forging, automotive parts, manufacturing, precision parts, metal fabrication",
    openGraph: {
        title: "PT. Systema Precision - CNC Machining, Metal Stamping & Hot Forging",
        description:
            "Leading manufacturer of automotive and non-automotive metal components. Specializing in CNC machining, metal stamping, and hot forging services.",
        images: ["https://img.harianjogja.com/posts/2023/06/10/1138188/perusahaan-ilustrasi-freepik.jpg"],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
