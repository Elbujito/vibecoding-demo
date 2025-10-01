import Head from 'next/head';
import LandingHeader from '../components/LandingHeader';
import Link from 'next/link';

export default function AboutPage() {
    return (
        <>
            <Head>
                <title>About | SES Template</title>
            </Head>
            <LandingHeader />
            <main className="flex flex-1 flex-col items-center justify-center min-h-[70vh] bg-gradient-to-br from-white via-indigo-50 to-orange-50 px-4">
                <div className="w-full max-w-2xl bg-white/90 rounded-2xl shadow-xl p-8 flex flex-col items-center">
                    <h1 className="text-3xl font-extrabold mb-2 text-center bg-gradient-to-r from-indigo-500 to-orange-400 bg-clip-text text-transparent">
                        About the SES Template
                    </h1>
                    <p className="text-gray-700 mb-6 text-center text-lg">
                        This repository is a starter template for SES users building satellite operations applications. It includes a modern UI, layout, i18n, and example components to accelerate delivery of mission dashboards, pass planning, and alerting.
                    </p>
                    <div className="mb-6">
                        <h2 className="text-xl font-bold mb-2 text-indigo-600">Why this template?</h2>
                        <ul className="list-disc list-inside text-gray-700 space-y-2">
                            <li>Prebuilt UI patterns for telemetry, alerts, and dashboards</li>
                            <li>Integration-ready structure for SES data sources and APIs</li>
                            <li>Flexible components to adapt to mission-specific workflows</li>
                            <li>Accelerate internal app development with consistent UX</li>
                        </ul>
                    </div>
                    <div className="mb-6">
                        <h2 className="text-xl font-bold mb-2 text-indigo-600">Our Vision</h2>
                        <p className="text-gray-700">
                            We believe teams should focus on mission logic, not boilerplate. This template provides a clean foundation so SES users can ship reliable operations tools faster.
                        </p>
                    </div>
                    <div className="text-gray-500 text-sm text-center">
                        Built with ❤️ as an open template for SES users. <br />
                        Have questions? <Link href="/contact" className="text-indigo-600 underline">Contact us</Link>.
                    </div>
                </div>
            </main>
        </>
    );
}