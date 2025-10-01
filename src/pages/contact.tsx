import Head from 'next/head';
import { useState } from 'react';
import LandingHeader from '../components/LandingHeader';

export default function ContactPage() {
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const form = e.target as HTMLFormElement;
        const name = (form.elements.namedItem('name') as HTMLInputElement).value;
        const email = (form.elements.namedItem('email') as HTMLInputElement).value;
        const message = (form.elements.namedItem('message') as HTMLInputElement).value;

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, message }),
            });
            if (res.ok) {
                setSent(true);
            } else {
                const data = await res.json();
                setError(data.error || 'Failed to send message.');
            }
        } catch (err) {
            setError('Failed to send message.');
        }
        setLoading(false);
    };

    return (
        <>
            <Head>
                <title>Contact | Flare</title>
            </Head>
            <LandingHeader />
            <main className="flex flex-1 flex-col items-center justify-center min-h-[70vh] bg-gradient-to-br from-white via-indigo-50 to-orange-50 px-4">
                <div className="w-full max-w-lg bg-white/90 rounded-2xl shadow-xl p-8 flex flex-col items-center">
                    <h1 className="text-3xl font-extrabold mb-2 text-center bg-gradient-to-r from-indigo-500 to-orange-400 bg-clip-text text-transparent">
                        Contact Us
                    </h1>
                    <p className="text-gray-600 mb-6 text-center">
                        Have a question, feedback, or partnership idea? Fill out the form below and our team will get back to you soon.
                    </p>
                    {sent ? (
                        <div className="text-green-600 font-semibold text-center py-8">
                            Thank you! Your message has been sent.
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                className="px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                className="px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                required
                            />
                            <textarea
                                name="message"
                                placeholder="Your Message"
                                rows={5}
                                className="px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
                                required
                            />
                            <button
                                type="submit"
                                className="w-full px-4 py-3 rounded-md bg-gradient-to-r from-orange-400 to-indigo-600 text-white font-semibold shadow hover:from-orange-500 hover:to-indigo-700 transition-colors"
                                disabled={loading}
                            >
                                {loading ? "Sending..." : "Send Message"}
                            </button>
                            {error && (
                                <div className="text-red-600 font-semibold text-center">{error}</div>
                            )}
                        </form>
                    )}
                    <div className="mt-8 text-gray-500 text-sm text-center">
                        Or email us directly at <a href="mailto:hello@flare.com" className="text-indigo-600 underline">hello@flare.com</a>
                    </div>
                </div>
            </main>
        </>
    );
}