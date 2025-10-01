import Head from 'next/head';
import { useState, useEffect } from 'react';
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import LandingHeader from '../components/LandingHeader';
import Link from 'next/link';
import Hero from 'src/containers/landing/Hero';
import Features from 'src/containers/landing/Features';
import HowItWorks from 'src/containers/landing/HowItWorks';

export default function Home() {
    const { data: session } = useSession();
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const [showCookie, setShowCookie] = useState(false);
    const [cookieAccepted, setCookieAccepted] = useState<boolean | null>(null);

    useEffect(() => {
        const consent = localStorage.getItem('cookieConsent');
        if (consent === null) setShowCookie(true);
        else setCookieAccepted(consent === 'accepted');
    }, []);

    const handleCookie = (accepted: boolean) => {
        setCookieAccepted(accepted);
        setShowCookie(false);
        localStorage.setItem('cookieConsent', accepted ? 'accepted' : 'rejected');
    };

    const handleStart = (e: React.FormEvent) => {
        e.preventDefault();
        if (session) {
            router.push("/explore");
        } else {
            router.push("/login");
        }
    };

    return (
        <>
            <Head>
                <title>SES | Satellite Operations App Template</title>
                <meta name="description" content="Starter template for SES users to build satellite operations applications. Use this scaffold to accelerate mission workflows, dashboards, and integrations." />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <LandingHeader />
            <main className="flex flex-col min-h-screen bg-[#f8fafc]">
                <Hero submitted={submitted} email={email} setEmail={setEmail} handleSubmit={handleStart} />
                <Features />
                <HowItWorks />
            </main>
            <footer className="container mx-auto px-6 py-8 border-t border-gray-200 mt-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-600">© 2025 SES Template. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="/about" className="text-gray-600 hover:text-black transition-colors text-sm">About</Link>
                        <Link href="/terms" className="text-gray-600 hover:text-black transition-colors text-sm">Terms</Link>
                        <Link href="/privacy" className="text-gray-600 hover:text-black transition-colors text-sm">Privacy</Link>
                    </div>
                </div>
            </footer>
            {showCookie && (
                <div className="fixed bottom-4 left-0 w-full flex justify-center z-50">
                    <div className="bg-white border border-gray-200 shadow-xl rounded-xl px-6 py-5 flex flex-col md:flex-row items-center gap-4 max-w-xl w-full mx-4">
                        <span className="text-gray-700 text-sm flex-1">
                            We use cookies to enhance your experience and analyze site usage. You can accept or reject cookies. See our&nbsp;
                            <Link href="/privacy" className="underline text-indigo-600 hover:text-indigo-800">Privacy Policy</Link>.
                        </span>
                        <div className="flex gap-2 mt-2 md:mt-0">
                            <button
                                onClick={() => handleCookie(true)}
                                className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-semibold text-sm shadow hover:from-indigo-600 hover:to-blue-600 transition"
                            >
                                Accept
                            </button>
                            <button
                                onClick={() => handleCookie(false)}
                                className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold text-sm shadow hover:bg-gray-300 transition"
                            >
                                Reject
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}