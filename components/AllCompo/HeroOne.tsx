"use client";

import React from "react";

function HeroOne() {
    return (
        <section className="min-h-screen bg-green-400 text-white flex items-center px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

                {/* Text Side */}
                <div>
                    <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                        Build Modern
                        <span className="text-yellow-400"> Web Apps</span>
                    </h1>

                    <p className="mt-5 text-gray-400">
                        Next.js + TypeScript + Tailwind CSS দিয়ে আমরা
                        fast, scalable এবং modern web application তৈরি করি।
                    </p>

                    <button className="mt-6 bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold">
                        Get Started
                    </button>
                </div>

                {/* Grid Box */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-800 p-6 rounded-xl text-center">Fast</div>
                    <div className="bg-gray-800 p-6 rounded-xl text-center">SEO</div>
                    <div className="bg-gray-800 p-6 rounded-xl text-center">Secure</div>
                    <div className="bg-gray-800 p-6 rounded-xl text-center">Scalable</div>
                </div>

            </div>
        </section>
    );
}

export default HeroOne;