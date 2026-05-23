/*=========================================
📁 app/about/page.tsx
=========================================*/

import React from "react";
import { FaInfoCircle, FaRocket, FaUsers, FaLaptopCode } from "react-icons/fa";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-gray-50 px-6 py-12 pt-20">
            <section className="max-w-6xl mx-auto">

                {/* Heading */}
                <h1 className="text-4xl font-bold text-center text-blue-600 mb-6 flex items-center justify-center gap-2">
                    <FaInfoCircle /> About Us
                </h1>

                <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
                    আমরা একটি আধুনিক Web Development Team, যারা scalable, fast এবং secure
                    digital solution তৈরি করি।
                </p>

                {/* Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {/* Card 1 */}
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
                        <FaRocket className="text-3xl text-purple-500 mb-3" />
                        <h3 className="font-bold text-lg">Our Mission</h3>
                        <p className="text-gray-600 text-sm mt-2">
                            Business গুলোকে digital transformation এর মাধ্যমে আরও দ্রুত উন্নত করা।
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
                        <FaUsers className="text-3xl text-green-500 mb-3" />
                        <h3 className="font-bold text-lg">Our Team</h3>
                        <p className="text-gray-600 text-sm mt-2">
                            Experienced developers, designers এবং problem solvers নিয়ে গঠিত একটি টিম।
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
                        <FaLaptopCode className="text-3xl text-blue-500 mb-3" />
                        <h3 className="font-bold text-lg">What We Do</h3>
                        <p className="text-gray-600 text-sm mt-2">
                            আমরা React, Next.js, Node.js এবং MongoDB দিয়ে full-stack application তৈরি করি।
                        </p>
                    </div>

                </div>

                {/* Extra Section */}
                <div className="mt-12 bg-white p-8 rounded-xl shadow">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">
                        কেন আমাদের choose করবেন?
                    </h2>

                    <ul className="space-y-2 text-gray-600 list-disc pl-5">
                        <li>Fast & optimized web application</li>
                        <li>Modern UI/UX design</li>
                        <li>Secure backend architecture</li>
                        <li>Scalable and maintainable code</li>
                        <li>Client-focused development approach</li>
                    </ul>
                </div>

            </section>
        </main>
    );
}