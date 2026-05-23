"use client";

import React from "react";

function HeroThree() {
    return (
        <section className="min-h-screen bg-gray-100 flex items-center px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                {/* Grid Services */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-6 rounded-xl shadow">Web Design</div>
                    <div className="bg-white p-6 rounded-xl shadow">Frontend</div>
                    <div className="bg-white p-6 rounded-xl shadow">Backend</div>
                    <div className="bg-white p-6 rounded-xl shadow">API</div>
                </div>

                {/* Text */}
                <div>
                    <h1 className="text-5xl font-bold text-gray-900">
                        Our Services
                    </h1>

                    <p className="mt-5 text-gray-600">
                        আমরা complete fullstack solution দিই —
                        UI design থেকে backend API এবং database integration পর্যন্ত।
                    </p>

                    <button className="mt-6 bg-black text-white px-6 py-3 rounded-lg">
                        Contact Us
                    </button>
                </div>

            </div>
        </section>
    );
}

export default HeroThree;