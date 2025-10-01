import Head from 'next/head';
import Nav from '@ui/Nav';
import Header from '@ui/Header';
import Footer from '@ui/Footer';
import Search from '@ui/Search';
import PanelItem from '@ui/PanelItem';
import Panel from '@ui/Panel';
import PanelItemTrends from '@ui/PanelItemTrends';
import { useState, useRef, useEffect } from 'react';
import { RiMapPin2Line, RiSendPlaneFill, RiTimeLine, RiInformationLine } from 'react-icons/ri';

interface EstimateResult {
    service: string;
    location: string;
    estimatedPrice: {
        low: number;
        average: number;
        high: number;
    };
    factors: string[];
    suggestions: {
        text: string;
        savings: string;
    }[];
}

export default function Estimate() {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [conversation, setConversation] = useState<{
        type: 'prompt' | 'response';
        content: string | EstimateResult;
    }[]>([]);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Sample estimate data - In a real app, this would come from an API
    const generateEstimate = (query: string): EstimateResult => {
        // Extract simple satellite ops cues
        const passMatch = query.match(/(pass|contact|downlink|uplink|window)/i);
        const stationMatch = query.match(/(svalbard|kiruna|fairbanks|alaska|inuvik|madrid|new york|berlin|sfo|san francisco)/i);

        const service = passMatch ? passMatch[0] : 'Contact window';
        const location = stationMatch ? stationMatch[0] : 'Global';

        // Build mock durations in seconds
        let estimateData: EstimateResult = {
            service,
            location,
            estimatedPrice: {
                low: 240,      // 4m
                average: 480,  // 8m
                high: 720      // 12m
            },
            factors: [
                'Orbit parameters (inclination, altitude)',
                'Max elevation and visibility',
                'Ground station availability and conflicts'
            ],
            suggestions: [
                { text: 'Prefer higher elevation passes for better link margin', savings: '~+20% throughput' },
                { text: 'Avoid maintenance windows and high-load periods', savings: 'fewer conflicts' }
            ]
        };

        // Adjust by location heuristics
        if (/svalbard|kiruna|fairbanks|alaska|inuvik/i.test(location)) {
            estimateData.estimatedPrice.low += 60;
            estimateData.estimatedPrice.average += 90;
            estimateData.estimatedPrice.high += 120;
        }

        // Ensure integers
        estimateData.estimatedPrice.low = Math.round(estimateData.estimatedPrice.low);
        estimateData.estimatedPrice.average = Math.round(estimateData.estimatedPrice.average);
        estimateData.estimatedPrice.high = Math.round(estimateData.estimatedPrice.high);

        return estimateData;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!prompt.trim()) return;

        // Add user prompt to conversation
        setConversation([...conversation, {
            type: 'prompt',
            content: prompt
        }]);

        // Clear input and show loading
        setPrompt('');
        setIsLoading(true);

        // Simulate API delay
        setTimeout(() => {
            const estimate = generateEstimate(prompt);

            setConversation(prev => [...prev, {
                type: 'response',
                content: estimate
            }]);

            setIsLoading(false);
        }, 1500);
    };

    // Scroll to bottom when conversation updates
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [conversation]);

    // Example prompts for users to try
    const examplePrompts = [
        "LEO 98° inclination over New York: next 24h pass durations",
        "S-band downlink time via Svalbard station tomorrow",
        "Ground station load for X-band in Alaska this week",
        "Contact opportunities for GEO telemetry window",
    ];

    return (
        <>
            <Head>
                <title>SES | Contact Time Estimator</title>
                <meta name="description" content="Estimate pass duration, downlink time, and contact opportunities by location" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <div className="min-h-screen flex max-w-7xl mx-auto xl:grid xl:grid-cols-10 gap-5">
                <Nav />
                <main className="col-span-5 w-full border-x border-slate-200 flex flex-col">
                    <Header title="Contact Time Estimator" />

                    {/* Conversation area */}
                    <div className="flex-1 overflow-y-auto p-4">
                        {conversation.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full max-w-md mx-auto text-center">
                                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                                    <RiInformationLine className="w-8 h-8 text-blue-500" />
                                </div>
                                <h2 className="text-2xl font-bold mb-3">Estimate Pass Duration & Downlink Time</h2>
                                <p className="text-slate-600 mb-8">
                                    Describe your satellite, ground station, and location to estimate contact opportunities and downlink time.
                                </p>

                                <div className="space-y-2 w-full">
                                    <p className="text-sm font-medium text-slate-700">Try asking about:</p>
                                    <div className="grid gap-2">
                                        {examplePrompts.map((example, i) => (
                                            <button
                                                key={i}
                                                onClick={() => setPrompt(example)}
                                                className="p-3 border border-slate-200 rounded-lg text-left hover:bg-slate-50 transition-colors text-slate-700"
                                            >
                                                {example}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {conversation.map((item, index) => (
                                    <div key={index}>
                                        {item.type === 'prompt' ? (
                                            <div className="flex items-start gap-4">
                                                <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center text-sm font-medium text-slate-600">
                                                    You
                                                </div>
                                                <div className="flex-1 bg-slate-100 p-4 rounded-2xl rounded-tl-none">
                                                    <p>{item.content as string}</p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex items-start gap-4">
                                                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-medium text-white">
                                                    AI
                                                </div>
                                                <div className="flex-1 border border-slate-200 p-4 rounded-2xl rounded-tl-none">
                                                    {typeof item.content === 'string' ? (
                                                        <p>{item.content}</p>
                                                    ) : (
                                                        <div className="space-y-4">
                                                            <div>
                                                                <h3 className="font-bold text-lg">
                                                                    Price Estimate: {(item.content as EstimateResult).service}
                                                                </h3>
                                                                <div className="flex items-center gap-2 text-sm text-slate-600 mt-1">
                                                                    <RiMapPin2Line />
                                                                    <span>{(item.content as EstimateResult).location}</span>
                                                                </div>
                                                            </div>

                                                            <div className="bg-slate-50 p-4 rounded-lg">
                                                                <h4 className="font-medium mb-3">Contact Window</h4>
                                                                <div className="relative h-8 bg-slate-200 rounded-full mb-3">
                                                                    <div
                                                                        className="absolute top-0 h-full bg-blue-200 rounded-full"
                                                                        style={{
                                                                            left: '0%',
                                                                            width: '100%'
                                                                        }}
                                                                    ></div>
                                                                    <div
                                                                        className="absolute top-0 bottom-0 w-2 bg-green-500"
                                                                        style={{
                                                                            left: '0%',
                                                                        }}
                                                                    ></div>
                                                                    <div
                                                                        className="absolute top-0 bottom-0 w-2 bg-blue-600"
                                                                        style={{
                                                                            left: '50%',
                                                                            transform: 'translateX(-50%)'
                                                                        }}
                                                                    ></div>
                                                                    <div
                                                                        className="absolute top-0 bottom-0 w-2 bg-red-500"
                                                                        style={{
                                                                            right: '0%',
                                                                        }}
                                                                    ></div>
                                                                </div>
                                                                <div className="flex justify-between text-sm">
                                                                    <div>
                                                                        <div className="font-medium">{(item.content as EstimateResult).estimatedPrice.low}s</div>
                                                                        <div className="text-xs text-slate-500">Min</div>
                                                                    </div>
                                                                    <div className="text-center">
                                                                        <div className="font-bold">{(item.content as EstimateResult).estimatedPrice.average}s</div>
                                                                        <div className="text-xs text-slate-500">Avg</div>
                                                                    </div>
                                                                    <div className="text-right">
                                                                        <div className="font-medium">{(item.content as EstimateResult).estimatedPrice.high}s</div>
                                                                        <div className="text-xs text-slate-500">Max</div>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div>
                                                                <h4 className="font-medium mb-2">Estimation Factors</h4>
                                                                <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                                                                    {(item.content as EstimateResult).factors.map((factor, i) => (
                                                                        <li key={i}>{factor}</li>
                                                                    ))}
                                                                </ul>
                                                            </div>

                                                            <div>
                                                                <h4 className="font-medium mb-2">Planning Tips</h4>
                                                                <div className="space-y-3">
                                                                    {(item.content as EstimateResult).suggestions.map((suggestion, i) => (
                                                                        <div key={i} className="flex items-start gap-2 text-sm">
                                                                            <div className="bg-green-100 text-green-800 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap">
                                                                                Save {suggestion.savings}
                                                                            </div>
                                                                            <p className="text-slate-700">{suggestion.text}</p>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>

                                                            <div className="text-sm text-slate-500 flex items-center gap-1 mt-2">
                                                                <RiTimeLine />
                                                                <span>Estimates are illustrative. Connect real ephemerides and station data.</span>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                                {isLoading && (
                                    <div className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-medium text-white">
                                            AI
                                        </div>
                                        <div className="flex-1 border border-slate-200 p-4 rounded-2xl rounded-tl-none">
                                            <div className="flex space-x-2">
                                                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                                                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>
                        )}
                    </div>

                    {/* Input area */}
                    <div className="border-t border-slate-200 p-4">
                        <form onSubmit={handleSubmit} className="flex gap-2">
                            <input
                                type="text"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="Ask about passes, e.g., 'LEO pass duration over Madrid tonight'"
                                className="flex-1 px-4 py-3 border border-slate-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                                type="submit"
                                disabled={!prompt.trim() || isLoading}
                                className={`p-3 rounded-full ${prompt.trim() && !isLoading
                                    ? 'bg-blue-500 text-white hover:bg-blue-600'
                                    : 'bg-slate-200 text-slate-400'
                                    } transition-colors`}
                            >
                                <RiSendPlaneFill className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </main>
                <aside className="col-span-3 hidden xl:flex flex-col w-[350px]">
                    <div className="sticky top-0">
                        <Search />
                        <Panel title="Common Queries" href="/">
                            <div className="px-4 py-3 space-y-3">
                                <div>
                                    <h4 className="font-medium text-sm mb-2">LEO</h4>
                                    <div className="flex flex-wrap gap-2">
                                        <button onClick={() => setPrompt("Next 24h passes over Berlin")} className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full">Next Passes</button>
                                        <button onClick={() => setPrompt("Max elevation tonight in SFO")} className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full">Max Elevation</button>
                                        <button onClick={() => setPrompt("Downlink time tomorrow via Fairbanks")} className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full">Downlink Time</button>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-medium text-sm mb-2">Ground Stations</h4>
                                    <div className="flex flex-wrap gap-2">
                                        <button onClick={() => setPrompt("Station load this week in Alaska")} className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full">Station Load</button>
                                        <button onClick={() => setPrompt("Visibility for S-band Europe")} className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full">Visibility</button>
                                        <button onClick={() => setPrompt("Conflicts for X-band tomorrow")} className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full">Conflicts</button>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-medium text-sm mb-2">Telemetry</h4>
                                    <div className="flex flex-wrap gap-2">
                                        <button onClick={() => setPrompt("Anomaly rate last 7d")} className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full">Anomaly Rate</button>
                                        <button onClick={() => setPrompt("Telemetry gaps next 24h")} className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full">Telemetry Gaps</button>
                                        <button onClick={() => setPrompt("Alert window for payload ops")} className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full">Alert Window</button>
                                    </div>
                                </div>
                            </div>
                        </Panel>
                        <Panel title="What's happening" href="/">
                            <PanelItemTrends
                                title="#AmazonEmailScam"
                                category="Scam Alert"
                                stat="32.8K"
                            />
                            <PanelItemTrends
                                title="Fake Parking Tickets"
                                category="Scam Alert"
                                stat="18.3K"
                            />
                            <PanelItemTrends
                                title="CityFitness Deal"
                                category="Hot Deal"
                                stat="24.2K"
                            />
                            <PanelItemTrends
                                title="EV Mechanics"
                                category="Service Search"
                                stat="15.9K"
                            />
                        </Panel>
                        <Footer />
                    </div>
                </aside>
            </div>
        </>
    );
}