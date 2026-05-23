"use client";

import React from "react";

function HeroTwo() {
    return (
        <section className="min-h-screen bg-blue-50 flex items-center px-6">
            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

                {/* Text */}
                <div>
                    <h1 className="text-5xl font-bold text-gray-800">
                        About Our Development
                    </h1>

                    <p className="mt-5 text-gray-600">
                        আমরা MERN Stack এবং Next.js ব্যবহার করে
                        professional level web application তৈরি করি।
                        আমাদের লক্ষ্য high performance ও clean UI।
                    </p>

                    <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg">
                        Learn More
                    </button>
                </div>

                {/* Grid Cards */}
                <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-white p-6 rounded-lg shadow">React</div>
                    <div className="bg-white p-6 rounded-lg shadow">Next.js</div>
                    <div className="bg-white p-6 rounded-lg shadow">Node.js</div>
                    <div className="bg-white p-6 rounded-lg shadow">MongoDB</div>
                </div>

            </div>
        </section>
    );
}

export default HeroTwo;