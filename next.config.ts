import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "placehold.co",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "images.bisnis.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "ueeshop.ly200-cdn.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "top3dshop.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "4.imimg.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "http",
                hostname: "hndautomotiveparts.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "www.cyner.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "img.favpng.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "img.harianjogja.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "garudametalindo.co.id",
                port: "",
                pathname: "/**",
            },
        ],
    },
};

export default nextConfig;
