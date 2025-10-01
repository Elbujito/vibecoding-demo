import Head from 'next/head';
import LandingHeader from '../components/LandingHeader';
import Link from 'next/link';

export default function PrivacyPage() {
    return (
        <>
            <Head>
                <title>Privacy Policy | SES Template</title>
            </Head>
            <LandingHeader />
            <main className="flex flex-1 flex-col items-center justify-center min-h-[70vh] bg-gradient-to-br from-white via-indigo-50 to-orange-50 px-4">
                <div className="w-full max-w-2xl bg-white/90 rounded-2xl shadow-xl p-8 flex flex-col">
                    <h1 className="text-3xl font-extrabold mb-4 text-center bg-gradient-to-r from-indigo-500 to-orange-400 bg-clip-text text-transparent">
                        Privacy Policy
                    </h1>
                    <p className="text-gray-700 mb-4">
                        Your privacy is important to us. This Privacy Policy explains how this SES template collects, uses, and protects your information.
                    </p>
                    <h2 className="text-xl font-bold mb-2 text-indigo-600">Information We Collect</h2>
                    <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                        <li>Account information (name, email, password)</li>
                        <li>Service requests and communications</li>
                        <li>Usage data and analytics</li>
                        <li>Cookies and similar technologies</li>
                    </ul>
                    <h2 className="text-xl font-bold mb-2 text-indigo-600">How We Use Your Information</h2>
                    <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                        <li>To provide and improve our services</li>
                        <li>To personalize your experience</li>
                        <li>To communicate with you about your account or services</li>
                        <li>To ensure security and prevent fraud</li>
                    </ul>
                    <h2 className="text-xl font-bold mb-2 text-indigo-600">Your Rights</h2>
                    <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                        <li>Access, update, or delete your information</li>
                        <li>Opt out of marketing communications</li>
                        <li>Request data portability</li>
                    </ul>
                    <h2 className="text-xl font-bold mb-2 text-indigo-600">Contact Us</h2>
                    <p className="text-gray-700 mb-2">
                        If you have any questions about this Privacy Policy, please{' '}
                        <Link href="/contact" className="text-indigo-600 underline">contact us</Link>.
                    </p>
                    <p className="text-gray-500 text-xs mt-6 text-center">
                        Last updated: June 2025
                    </p>
                </div>
            </main>
        </>
    );
}