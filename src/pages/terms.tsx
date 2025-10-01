import Head from 'next/head';
import LandingHeader from '../components/LandingHeader';
import Link from 'next/link';

export default function TermsPage() {
    return (
        <>
            <Head>
                <title>Terms of Service | SES Template</title>
            </Head>
            <LandingHeader />
            <main className="flex flex-1 flex-col items-center justify-center min-h-[70vh] bg-gradient-to-br from-white via-indigo-50 to-orange-50 px-4">
                <div className="w-full max-w-2xl bg-white/90 rounded-2xl shadow-xl p-8 flex flex-col">
                    <h1 className="text-3xl font-extrabold mb-4 text-center bg-gradient-to-r from-indigo-500 to-orange-400 bg-clip-text text-transparent">
                        Terms of Service
                    </h1>
                    <p className="text-gray-700 mb-4">
                        Welcome! Please read these Terms of Service carefully before using this SES template.
                    </p>
                    <h2 className="text-xl font-bold mb-2 text-indigo-600">1. Acceptance of Terms</h2>
                    <p className="text-gray-700 mb-4">
                        By accessing or using this template, you agree to be bound by these terms and all applicable laws and regulations.
                    </p>
                    <h2 className="text-xl font-bold mb-2 text-indigo-600">2. User Accounts</h2>
                    <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                        <li>You must provide accurate and complete information when creating an account.</li>
                        <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
                        <li>You are responsible for all activities that occur under your account.</li>
                    </ul>
                    <h2 className="text-xl font-bold mb-2 text-indigo-600">3. Acceptable Use</h2>
                    <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                        <li>Do not use this template for unlawful, harmful, or fraudulent activities.</li>
                        <li>Respect the rights and privacy of others.</li>
                        <li>Do not attempt to disrupt or compromise the platform.</li>
                    </ul>
                    <h2 className="text-xl font-bold mb-2 text-indigo-600">4. Template Nature</h2>
                    <p className="text-gray-700 mb-4">
                        This project is a template intended to be customized by SES users. It does not provide services by itself and makes no guarantees about derived applications.
                    </p>
                    <h2 className="text-xl font-bold mb-2 text-indigo-600">5. Limitation of Liability</h2>
                    <p className="text-gray-700 mb-4">
                        The maintainers are not liable for any damages or losses resulting from your use of this template or applications built from it.
                    </p>
                    <h2 className="text-xl font-bold mb-2 text-indigo-600">6. Changes to Terms</h2>
                    <p className="text-gray-700 mb-4">
                        We may update these Terms of Service at any time. Continued use of this template means you accept the revised terms.
                    </p>
                    <h2 className="text-xl font-bold mb-2 text-indigo-600">7. Contact</h2>
                    <p className="text-gray-700 mb-2">
                        If you have any questions about these terms, please{' '}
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