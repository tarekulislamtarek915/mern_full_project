

/*=========================================
📁 app/contact/page.tsx
=========================================*/

import React from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-100 to-white px-6 py-12 pt-32">
            <section className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-bold text-green-600 mb-8">
                    Contact Us
                </h1>

                <form className="space-y-4 bg-white p-6 rounded-xl shadow">
                    <input className="w-full border p-3 rounded" placeholder="Your Name" />
                    <input className="w-full border p-3 rounded" placeholder="Email" />
                    <textarea
                        className="w-full border p-3 rounded"
                        rows={4}
                        placeholder="Message"
                    />

                    <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
                        Send Message
                    </button>
                </form>

                <div className="mt-10 space-y-3 text-gray-700">
                    <p className="flex items-center gap-2">
                        <FaMapMarkerAlt /> Dhaka, Bangladesh
                    </p>
                    <p className="flex items-center gap-2">
                        <FaEnvelope /> hello@nextapp.com
                    </p>
                    <p className="flex items-center gap-2">
                        <FaPhone /> +880 1700-000000
                    </p>
                </div>
            </section>
        </main>
    );
}


/*=========================================
📦 INSTALL REQUIRED
=========================================
npm install react-icons

AND ENABLE TAILWIND CSS IN NEXT.JS
=========================================*/
