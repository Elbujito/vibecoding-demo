import Head from 'next/head';
import { useEffect, useState } from 'react';
import Nav from '@ui/Nav';
import Footer from '@ui/Footer';
import { RiEyeOffLine, RiTimerLine, RiGroupLine, RiMailSendLine, RiArrowRightLine, RiCheckLine } from 'react-icons/ri';
import classNames from 'classnames';
import { useRouter } from 'next/router';
import { useSession } from "next-auth/react";
import { DashboardPersonalizeButton } from '@ui/Personalized';

// Mock categories and operational items
const mockCategories = [
    { id: 1, name: "Pass Windows", icon: "https://cdn-icons-png.flaticon.com/512/869/869869.png" },
    { id: 2, name: "Ground Stations", icon: "https://cdn-icons-png.flaticon.com/512/868/868786.png" },
    { id: 3, name: "Anomalies", icon: "https://cdn-icons-png.flaticon.com/512/1827/1827951.png" },
];

const mockProposals = [
    {
        id: 1,
        title: "LEO Pass Window over Alaska",
        description: "Next 24h contact opportunities via Fairbanks and Poker Flat GS.",
        categoryId: 1,
        company: "Ops",
        price: "—",
        timeLeft: "3h",
        bids: 2,
        status: "Scheduled",
        detectedSuppliers: [
            { name: "Fairbanks X-band", contacted: true, offer: "9m 20s", status: "Scheduled" },
            { name: "Poker Flat S-band", contacted: true, offer: "7m 05s", status: "Scheduled" },
            { name: "Inuvik S-band", contacted: false, offer: null, status: "Detected" }
        ],
        details: { brand: "Max Elev: 72°", model: "DL: ~6.2 GB" }
    },
    {
        id: 2,
        title: "S-band Station Load (EU)",
        description: "Weekly utilization across S-band European stations.",
        categoryId: 2,
        company: "Ops",
        price: "—",
        timeLeft: "5 days",
        bids: 1,
        status: "Open",
        detectedSuppliers: [
            { name: "Svalbard", contacted: true, offer: "Load: 68%", status: "Observed" },
            { name: "Kiruna", contacted: false, offer: null, status: "Detected" }
        ],
        details: { brand: "Conflicts: 3", model: "Maint: Thu" }
    },
    {
        id: 3,
        title: "Telemetry Anomaly: Battery Temp Spike",
        description: "Short-lived temperature spike on battery pack B during last pass.",
        categoryId: 3,
        company: "Ops",
        price: "—",
        timeLeft: "1 week",
        bids: 0,
        status: "Open",
        detectedSuppliers: [
            { name: "Threshold Breach", contacted: false, offer: null, status: "Detected" },
            { name: "Cooling Cmd Plan", contacted: false, offer: null, status: "Detected" }
        ],
        details: { brand: "Peak: 46.2°C", model: "Duration: 3m" }
    }
];

export default function Explore() {
    const router = useRouter();
    const { data: session, status } = useSession();
    const [categories] = useState(mockCategories);
    const [proposals] = useState(mockProposals);
    const [businessCategory, setBusinessCategory] = useState<number | 'All'>('All');
    const [loading, setLoading] = useState(false);

    // Only buyers are supported
    useEffect(() => {
        if (status === "loading") return;
    }, [router, session, status]);

    const filteredProposals = proposals.filter((proposal) => {
        return businessCategory === 'All' || proposal.categoryId === businessCategory;
    });

    if (loading) {
        return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

    return (
        <>
            <Head>
                <title>SES | Operations Explorer</title>
                <meta name="description" content="Explore satellite passes, ground stations, tasks, and anomalies. Filter operational items, personalize categories, and track mission workflows." />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <div className="min-h-screen flex">
                {/* Left Menu */}
                <div className="w-64 bg-gray-100 border-r border-gray-200 p-4">
                    <Nav />
                </div>
                {/* Main Content */}
                <div className="flex-grow flex flex-col">
                    <main className="flex-grow container mx-auto px-6 py-8">
                        {/* Personalized Button */}
                        <DashboardPersonalizeButton
                            user={null}
                            onCategoryChange={setBusinessCategory}
                            categories={categories}
                        />
                        {/* Header */}
                        <div className="flex justify-between items-center mb-8">
                            <h1 className="text-3xl font-bold text-gray-800">
                                Operations Overview
                            </h1>
                        </div>

                        {/* Flow Diagram */}
                        <div className="mb-10">
                            <h2 className="text-xl font-semibold text-gray-800 mb-4">Typical SES Ops Flow</h2>
                            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                                <div className="flex flex-col items-center">
                                    <div className="rounded-full bg-blue-100 p-4 mb-2">
                                        <RiMailSendLine className="text-blue-600 text-2xl" />
                                    </div>
                                    <span className="font-medium text-gray-700">Ingest Task</span>
                                </div>
                                <RiArrowRightLine className="text-2xl text-gray-400 hidden md:block" />
                                <div className="flex flex-col items-center">
                                    <div className="rounded-full bg-green-100 p-4 mb-2">
                                        <RiGroupLine className="text-green-600 text-2xl" />
                                    </div>
                                    <span className="font-medium text-gray-700">Find Pass Windows</span>
                                </div>
                                <RiArrowRightLine className="text-2xl text-gray-400 hidden md:block" />
                                <div className="flex flex-col items-center">
                                    <div className="rounded-full bg-yellow-100 p-4 mb-2">
                                        <RiMailSendLine className="text-yellow-600 text-2xl" />
                                    </div>
                                    <span className="font-medium text-gray-700">Schedule Contacts</span>
                                </div>
                                <RiArrowRightLine className="text-2xl text-gray-400 hidden md:block" />
                                <div className="flex flex-col items-center">
                                    <div className="rounded-full bg-indigo-100 p-4 mb-2">
                                        <RiCheckLine className="text-indigo-600 text-2xl" />
                                    </div>
                                    <span className="font-medium text-gray-700">Telemetry & Alerts</span>
                                </div>
                            </div>
                        </div>

                        {/* Categories */}
                        <div className="mb-8">
                            <h2 className="text-xl font-semibold text-gray-800 mb-4">Categories</h2>
                            <div className="flex space-x-4 overflow-x-auto">
                                <button
                                    key="All"
                                    onClick={() => setBusinessCategory('All')}
                                    className={classNames(
                                        'flex flex-col items-center px-4 py-2 rounded-lg border',
                                        businessCategory === 'All'
                                            ? 'border-blue-600 bg-blue-50'
                                            : 'border-gray-200 bg-white'
                                    )}
                                >
                                    <img src="https://cdn-icons-png.flaticon.com/512/1946/1946488.png" alt="All" className="w-8 h-8 mb-2" />
                                    <span className="text-sm font-medium text-gray-800">All</span>
                                </button>
                                {categories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => setBusinessCategory(Number(category.id))}
                                        className={classNames(
                                            'flex flex-col items-center px-4 py-2 rounded-lg border',
                                            businessCategory === category.id
                                                ? 'border-blue-600 bg-blue-50'
                                                : 'border-gray-200 bg-white'
                                        )}
                                    >
                                        <img src={category.icon} alt={category.name} className="w-8 h-8 mb-2" />
                                        <span className="text-sm font-medium text-gray-800">{category.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Proposals */}
                        <div>
                            <h2 className="text-xl font-semibold text-gray-800 mb-4">
                                Track Tasks, Passes & Anomalies
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredProposals.map((proposal) => (
                                    <div
                                        key={proposal.id}
                                        className="p-4 border rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white"
                                    >
                                        <h3 className="text-lg font-bold text-gray-800 mb-2">{proposal.title}</h3>
                                        <p className="text-sm text-gray-600 mb-4">{proposal.description}</p>
                                        {/* Flow: Detected Passes / Contacts */}
                                        <div className="mb-2">
                                            <span className="font-semibold text-gray-700">Detected Contact Opportunities:</span>
                                            <ul className="list-disc list-inside text-sm text-gray-700">
                                                {proposal.detectedSuppliers.map((supplier, idx) => (
                                                    <li key={idx}>
                                                        <span className="font-medium">{supplier.name}</span>
                                                        {supplier.contacted ? (
                                                            <>
                                                                {" "}
                                                                <span className="text-green-600">[Scheduled]</span>
                                                                {supplier.offer && (
                                                                    <> — <span className="text-blue-700">{supplier.offer}</span> <span className="text-gray-500">({supplier.status})</span></>
                                                                )}
                                                            </>
                                                        ) : (
                                                            <span className="text-yellow-600"> [Detected]</span>
                                                        )}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        {/* Proposal details */}
                                        {proposal.details && (
                                            <div className="text-sm text-gray-600 mb-4">
                                                {proposal.details.brand && <p><strong>Brand:</strong> {proposal.details.brand}</p>}
                                                {proposal.details.model && <p><strong>Model:</strong> {proposal.details.model}</p>}
                                            </div>
                                        )}
                                        <div className="flex items-center justify-between mb-2">
                                            {/* Confidential Company Name */}
                                            {proposal.company === 'Individual' ? (
                                                <span className="text-gray-800 font-medium">{proposal.company}</span>
                                            ) : (
                                                <div className="flex items-center space-x-2">
                                                    <RiEyeOffLine className="text-gray-400" />
                                                    <span className="text-gray-400 italic">Confidential</span>
                                                </div>
                                            )}
                                            {/* Price */}
                                            <span className="text-gray-800 font-medium">{proposal.price}</span>
                                        </div>
                                        {/* Additional Info */}
                                        <div className="flex items-center justify-between text-sm text-gray-600">
                                            <div className="flex items-center space-x-1">
                                                <RiTimerLine />
                                                <span>{proposal.timeLeft}</span>
                                            </div>
                                            <div className="flex items-center space-x-1">
                                                <RiGroupLine />
                                                <span>{proposal.bids} bids</span>
                                            </div>
                                            <span
                                                className={classNames(
                                                    'px-2 py-1 rounded-full text-xs font-medium',
                                                    proposal.status === 'Open'
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-red-100 text-red-800'
                                                )}
                                            >
                                                {proposal.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Info about automatic flow */}
                        <div className="mt-12 p-6 bg-blue-50 border border-blue-200 rounded-lg text-blue-900">
                            <h3 className="font-bold text-lg mb-2">How the SES Ops Template Works</h3>
                            <ul className="list-disc list-inside space-y-1 text-base">
                                <li>Ingest tasks or observations and classify them.</li>
                                <li>Discover contact opportunities across ground stations and time windows.</li>
                                <li>Schedule passes, monitor telemetry, and surface anomalies.</li>
                                <li>Track items end-to-end with consistent UI patterns and components.</li>
                            </ul>
                        </div>
                    </main>
                    <Footer />
                </div>
            </div>
        </>
    );
}