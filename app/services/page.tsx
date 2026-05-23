
/*=========================================
📁 app/services/page.tsx
=========================================*/

import React from "react";
import { FaPaintBrush, FaCode, FaDatabase, FaSearch } from "react-icons/fa";

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-gray-50 px-6 py-12 pt-24">
            <section className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-bold text-center text-purple-600 mb-12">
                    Our Services
                </h1>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
                        <FaPaintBrush className="text-3xl text-pink-500 mb-3" />
                        <h3 className="font-bold">UI/UX Design</h3>
                        <p className="text-gray-600 text-sm mt-2">
                            Modern এবং user friendly design তৈরি করি।
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
                        <FaCode className="text-3xl text-blue-500 mb-3" />
                        <h3 className="font-bold">Web Development</h3>
                        <p className="text-gray-600 text-sm mt-2">
                            React / Next.js দিয়ে full website তৈরি করি।
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
                        <FaDatabase className="text-3xl text-green-500 mb-3" />
                        <h3 className="font-bold">Backend API</h3>
                        <p className="text-gray-600 text-sm mt-2">
                            Node.js এবং MongoDB দিয়ে backend তৈরি করি।
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
                        <FaSearch className="text-3xl text-orange-500 mb-3" />
                        <h3 className="font-bold">SEO Optimization</h3>
                        <p className="text-gray-600 text-sm mt-2">
                            Google ranking boost করি।
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}

