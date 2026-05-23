
/*=========================================
📁 app/blog/page.tsx
=========================================*/

import React from "react";

export default function BlogPage() {
    return (
        <main className="min-h-screen bg-white px-6 py-12 pt-20">
            <section className="max-w-5xl mx-auto">
                <h1 className="text-4xl font-bold text-indigo-600 mb-10">
                    Latest Blog Posts
                </h1>

                <div className="space-y-6">
                    <article className="p-6 bg-gray-50 rounded-xl shadow">
                        <h2 className="text-2xl font-bold">Next.js কেন শিখবেন?</h2>
                        <p className="text-gray-600 mt-2">
                            Next.js হলো React এর উপর built framework যা fast এবং SEO friendly
                            web app তৈরি করে।
                        </p>
                    </article>

                    <article className="p-6 bg-gray-50 rounded-xl shadow">
                        <h2 className="text-2xl font-bold">MERN Stack Guide</h2>
                        <p className="text-gray-600 mt-2">
                            MongoDB, Express, React এবং Node.js দিয়ে full stack app তৈরি হয়।
                        </p>
                    </article>
                </div>
            </section>
        </main>
    );
}
