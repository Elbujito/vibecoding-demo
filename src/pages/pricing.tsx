import Head from 'next/head';
import { useState, useEffect } from 'react';
import LandingHeader from '../components/LandingHeader';

type StripePrice = {
    id: string;
    unit_amount: number | null;
    currency: string;
    recurring?: { interval: string };
};

type StripeProduct = {
    id: string;
    name: string;
    description?: string | null;
    prices: StripePrice[];
};

export default function PricingPage() {
    const [loading, setLoading] = useState(false);
    const [products, setProducts] = useState<StripeProduct[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [fetching, setFetching] = useState(true);
    const [selectedPlan, setSelectedPlan] = useState<string>('pro');

    useEffect(() => {
        setFetching(true);
        fetch('/api/price')
            .then(res => res.json())
            .then(data => {
                if (data.products) {
                    setProducts(data.products);
                } else {
                    setError('No products found');
                }
            })
            .catch(() => setError('Failed to load pricing'))
            .finally(() => setFetching(false));
    }, []);

    const handleSubscribe = async (priceId: string) => {
        setLoading(true);
        try {
            const res = await fetch('/api/price', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    priceId,
                    successUrl: `${window.location.origin}/success`,
                    cancelUrl: `${window.location.origin}/pricing`,
                }),
            });
            const data = await res.json();
            if (data.url) {
                window.location.href = data.url;
            } else {
                alert(data.error || "Stripe session error");
            }
        } catch (err) {
            alert("An error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const isSelected = (plan: string) => selectedPlan === plan;

    // Find plans by name
    const getPlan = (name: string) =>
        products.find(p => p.name.toLowerCase().includes(name.toLowerCase()));

    return (
        <>
            <Head>
                <title>Pricing | SES Template</title>
            </Head>
            <LandingHeader />
            <main className="flex flex-1 flex-col items-center justify-center min-h-[70vh] bg-gradient-to-br from-white via-indigo-50 to-orange-50 px-4">
                <div className="w-full max-w-5xl mx-auto py-12">
                    <h1 className="text-4xl font-extrabold text-center mb-4 bg-gradient-to-r from-indigo-500 to-orange-400 bg-clip-text text-transparent">
                        Simple, Transparent Pricing
                    </h1>
                    <p className="text-center text-gray-600 mb-10">
                        This is a template for SES satellite operations apps. Use it to bootstrap mission dashboards, pass planning, alerts, and integrations. Pricing below is placeholder content.
                    </p>
                    {error && (
                        <div className="text-red-500 text-center mb-8">{error}</div>
                    )}
                    <div className="grid md:grid-cols-3 gap-16">
                        {fetching ? (
                            <div className="flex flex-col items-center justify-center col-span-3">
                                <div className="animate-pulse h-8 w-32 bg-gray-200 rounded mb-4" />
                                <div className="animate-pulse h-6 w-48 bg-gray-100 rounded mb-2" />
                                <div className="animate-pulse h-4 w-40 bg-gray-100 rounded mb-2" />
                                <div className="animate-pulse h-10 w-32 bg-gray-200 rounded" />
                            </div>
                        ) : products.length > 0 ? (
                            <>
                                {/* Starter Plan */}
                                {(() => {
                                    const starter = getPlan('starter');
                                    if (!starter) return <div />;
                                    const price = starter.prices.find(p => p.recurring);
                                    return (
                                        <div
                                            key={starter.id}
                                            className={`bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center cursor-pointer transition-all duration-200 w-full
                                                ${isSelected('starter')
                                                    ? 'scale-105 border-orange-400 shadow-2xl z-20'
                                                    : 'hover:scale-105'
                                                }
                                            `}
                                            style={{
                                                borderWidth: isSelected('starter') ? 2 : 0,
                                                borderColor: isSelected('starter') ? '#fb923c' : 'transparent',
                                            }}
                                            onClick={() => setSelectedPlan('starter')}
                                        >
                                            <h2 className="text-xl font-bold mb-2">{starter.name}</h2>
                                            <div className="text-3xl font-extrabold mb-2">
                                                {price && price.unit_amount !== null
                                                    ? `${(price.unit_amount / 100).toLocaleString(undefined, { style: 'currency', currency: price.currency.toUpperCase() })}${price.recurring ? `/${price.recurring.interval}` : ''}`
                                                    : 'Free'}
                                            </div>
                                            <ul className="text-gray-700 mb-6 text-center space-y-2">
                                                <li>✔️ Post unlimited RFPs</li>
                                                <li>✔️ Receive up to 3 offers per RFP</li>
                                                <li>✔️ AI supplier matching</li>
                                                <li>✔️ Automated email invitations</li>
                                                <li>✔️ Track and compare offers</li>
                                                <li>✔️ No credit card required</li>
                                            </ul>
                                            <button
                                                className="w-full px-4 py-2 rounded-md bg-gradient-to-r from-indigo-500 to-orange-400 text-white font-semibold shadow"
                                                disabled
                                            >
                                                Get Started
                                            </button>
                                        </div>
                                    );
                                })()}
                                {/* Pro Plan */}
                                {(() => {
                                    const pro = getPlan('pro');
                                    if (!pro) return <div />;
                                    const price = pro.prices.find(p => p.recurring);
                                    return (
                                        <div
                                            key={pro.id}
                                            className={`bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center border-2 cursor-pointer transition-all duration-200 w-full
                                                ${isSelected('pro') ? 'scale-110 border-orange-400 shadow-2xl z-20' : 'border-indigo-400 hover:scale-105'}
                                            `}
                                            onClick={() => setSelectedPlan('pro')}
                                        >
                                            <h2 className="text-xl font-bold mb-2">{pro.name}</h2>
                                            <div className="text-3xl font-extrabold mb-2">
                                                {price && price.unit_amount !== null
                                                    ? `${(price.unit_amount / 100).toLocaleString(undefined, { style: 'currency', currency: price.currency.toUpperCase() })}${price.recurring ? `/${price.recurring.interval}` : ''}`
                                                    : 'Free'}
                                            </div>
                                            <ul className="text-gray-700 mb-6 text-center space-y-2">
                                                <li>✔️ Everything in Starter</li>
                                                <li>✔️ Unlimited offers per RFP</li>
                                                <li>✔️ Priority email support</li>
                                                <li>✔️ Advanced analytics & reporting</li>
                                                <li>✔️ Fraud detection & supplier scoring</li>
                                            </ul>
                                            {price ? (
                                                <button
                                                    className="w-full px-4 py-2 rounded-md bg-gradient-to-r from-orange-400 to-indigo-600 text-white font-semibold shadow hover:from-orange-500 hover:to-indigo-700 transition-colors"
                                                    onClick={() => handleSubscribe(price.id)}
                                                    disabled={loading}
                                                >
                                                    {loading ? "Redirecting..." : `Subscribe ${pro.name}`}
                                                </button>
                                            ) : (
                                                <button
                                                    className="w-full px-4 py-2 rounded-md bg-gradient-to-r from-indigo-500 to-orange-400 text-white font-semibold shadow"
                                                    disabled
                                                >
                                                    Get Started
                                                </button>
                                            )}
                                        </div>
                                    );
                                })()}
                                {/* Business Plan */}
                                {(() => {
                                    const business = getPlan('business');
                                    if (!business) return <div />;
                                    const price = business.prices.find(p => p.recurring);
                                    return (
                                        <div
                                            key={business.id}
                                            className={`bg-white/90 rounded-2xl shadow-lg p-8 flex flex-col items-center border cursor-pointer transition-all duration-200 w-full
                                                ${isSelected('business') ? 'scale-105 border-orange-400 shadow-xl z-10' : 'border-gray-200 hover:scale-102'}
                                            `}
                                            onClick={() => setSelectedPlan('business')}
                                        >
                                            <h2 className="text-xl font-bold mb-2">{business.name}</h2>
                                            <div className="text-3xl font-extrabold mb-2">
                                                {price && price.unit_amount !== null
                                                    ? `${(price.unit_amount / 100).toLocaleString(undefined, { style: 'currency', currency: price.currency.toUpperCase() })}${price.recurring ? `/${price.recurring.interval}` : ''}`
                                                    : 'Free'}
                                            </div>
                                            <ul className="text-gray-700 mb-6 text-center space-y-2">
                                                <li>✔️ All Pro features</li>
                                                <li>✔️ Team management & multi-user access</li>
                                                <li>✔️ Custom integrations (API, ERP, etc.)</li>
                                                <li>✔️ Dedicated account manager</li>
                                                <li>✔️ Custom onboarding & training</li>
                                            </ul>
                                            {price ? (
                                                <button
                                                    className="w-full px-4 py-2 rounded-md bg-gradient-to-r from-indigo-500 to-orange-400 text-white font-semibold shadow hover:from-indigo-600 hover:to-orange-500 transition-colors"
                                                    onClick={() => handleSubscribe(price.id)}
                                                    disabled={loading}
                                                >
                                                    {loading ? "Redirecting..." : `Subscribe ${business.name}`}
                                                </button>
                                            ) : (
                                                <button
                                                    className="w-full px-4 py-2 rounded-md bg-gradient-to-r from-indigo-500 to-orange-400 text-white font-semibold shadow"
                                                    disabled
                                                >
                                                    Get Started
                                                </button>
                                            )}
                                        </div>
                                    );
                                })()}
                            </>
                        ) : (
                            // ...existing fallback code...
                            <>
                                {/* Fallback cards here */}
                            </>
                        )}
                    </div>
                    <p className="text-center text-gray-500 mt-10 text-sm">
                        All prices include VAT. Cancel anytime. <br />
                        <span className="text-xs">Starter/Pro/Business are example tiers only. Replace with your application's plans.</span>
                    </p>
                </div>
            </main>
        </>
    );
}