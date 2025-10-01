import Head from 'next/head';
import Nav from '@ui/Nav';
import Header from '@ui/Header';
import Footer from '@ui/Footer';
import Search from '@ui/Search';
import Panel from '@ui/Panel';
import PanelItemTrends from '@ui/PanelItemTrends';
import { useState, useMemo } from 'react';
import { RiMapPin2Line, RiSearchLine, RiBarChartBoxLine, RiFilterLine, RiDownload2Line, RiCheckboxCircleLine } from 'react-icons/ri';

type ServiceCategory = 'passes' | 'stations' | 'links';

interface ServiceData {
    service: string;
    category: ServiceCategory;
    avgPrice: number;
    minPrice: number;
    maxPrice: number;
    providers: number;
    location: string;
    avgRating: number;
    avgCompletionTime: string;
    clientSatisfaction: number;
}

export default function Compare() {
    const [activeCategory, setActiveCategory] = useState<ServiceCategory>('passes');
    const [showFilterPanel, setShowFilterPanel] = useState(false);
    const [searchLocation, setSearchLocation] = useState('');
    const [viewMode, setViewMode] = useState<'compact' | 'detailed'>('compact');
    const [selectedMetrics, setSelectedMetrics] = useState(['price', 'rating', 'time']);

    const categoryLabels = {
        passes: 'LEO Passes',
        stations: 'Ground Stations',
        links: 'Link Budgets',
    };

    const serviceData: Record<ServiceCategory, ServiceData[]> = {
        passes: [
            {
                service: 'LEO Southbound Pass',
                category: 'passes',
                avgPrice: 9,
                minPrice: 5,
                maxPrice: 14,
                providers: 4,
                location: 'Svalbard',
                avgRating: 72,
                avgCompletionTime: '9m 10s',
                clientSatisfaction: 65
            },
            {
                service: 'LEO Northbound Pass',
                category: 'passes',
                avgPrice: 7,
                minPrice: 4,
                maxPrice: 11,
                providers: 3,
                location: 'Fairbanks',
                avgRating: 65,
                avgCompletionTime: '7m 35s',
                clientSatisfaction: 58
            },
            {
                service: 'LEO Eastbound Pass',
                category: 'passes',
                avgPrice: 6,
                minPrice: 3,
                maxPrice: 9,
                providers: 2,
                location: 'Kiruna',
                avgRating: 61,
                avgCompletionTime: '6m 40s',
                clientSatisfaction: 54
            },
            {
                service: 'LEO Westbound Pass',
                category: 'passes',
                avgPrice: 5,
                minPrice: 2,
                maxPrice: 8,
                providers: 2,
                location: 'Alaska',
                avgRating: 58,
                avgCompletionTime: '5m 55s',
                clientSatisfaction: 49
            },
            {
                service: 'LEO Zenith Pass',
                category: 'passes',
                avgPrice: 10,
                minPrice: 6,
                maxPrice: 15,
                providers: 3,
                location: 'Antarctica',
                avgRating: 80,
                avgCompletionTime: '10m 05s',
                clientSatisfaction: 72
            },
            {
                service: 'Sun Interference Window',
                category: 'passes',
                avgPrice: 2,
                minPrice: 1,
                maxPrice: 3,
                providers: 1,
                location: 'Equatorial',
                avgRating: 22,
                avgCompletionTime: '2m 01s',
                clientSatisfaction: 18
            }
        ],
        stations: [
            {
                service: 'S-band Availability',
                category: 'stations',
                avgPrice: 68,
                minPrice: 45,
                maxPrice: 85,
                providers: 6,
                location: 'Europe',
                avgRating: 45,
                avgCompletionTime: '—',
                clientSatisfaction: 72
            },
            {
                service: 'X-band Availability',
                category: 'stations',
                avgPrice: 52,
                minPrice: 30,
                maxPrice: 76,
                providers: 5,
                location: 'Alaska',
                avgRating: 55,
                avgCompletionTime: '—',
                clientSatisfaction: 64
            },
            {
                service: 'S/X-band Conflicts',
                category: 'stations',
                avgPrice: 12,
                minPrice: 4,
                maxPrice: 22,
                providers: 4,
                location: 'Svalbard',
                avgRating: 0,
                avgCompletionTime: '—',
                clientSatisfaction: 38
            },
            {
                service: 'Maintenance Windows',
                category: 'stations',
                avgPrice: 3,
                minPrice: 1,
                maxPrice: 6,
                providers: 2,
                location: 'Kiruna',
                avgRating: 0,
                avgCompletionTime: '—',
                clientSatisfaction: 0
            }
        ],
        links: [
            {
                service: 'X-band Downlink Budget',
                category: 'links',
                avgPrice: 120,
                minPrice: 90,
                maxPrice: 160,
                providers: 1,
                location: 'Fairbanks',
                avgRating: 6.5,
                avgCompletionTime: '150 Mbps',
                clientSatisfaction: 75
            },
            {
                service: 'S-band Uplink Budget',
                category: 'links',
                avgPrice: 18,
                minPrice: 12,
                maxPrice: 28,
                providers: 1,
                location: 'Kiruna',
                avgRating: 4.0,
                avgCompletionTime: '—',
                clientSatisfaction: 68
            },
            {
                service: 'Rain Fade Margin',
                category: 'links',
                avgPrice: 8,
                minPrice: 3,
                maxPrice: 15,
                providers: 1,
                location: 'Tropical',
                avgRating: 0,
                avgCompletionTime: '—',
                clientSatisfaction: 32
            },
            {
                service: 'GEO Link Margin',
                category: 'links',
                avgPrice: 25,
                minPrice: 18,
                maxPrice: 34,
                providers: 1,
                location: 'Europe',
                avgRating: 0,
                avgCompletionTime: '—',
                clientSatisfaction: 45
            }
        ]
    };

    // Get all unique locations across all categories
    const allLocations = useMemo(() => {
        const locations = new Set<string>();

        Object.values(serviceData).forEach(categoryData => {
            categoryData.forEach(item => {
                locations.add(item.location);
            });
        });

        return Array.from(locations).sort((a, b) => {
            // Put National Average at the top
            if (a === 'National Average') return -1;
            if (b === 'National Average') return 1;
            return a.localeCompare(b);
        });
    }, [serviceData]);

    // Filter data based on selected category and search location
    const filteredData = useMemo(() => {
        if (!searchLocation) {
            return serviceData[activeCategory];
        }

        return serviceData[activeCategory].filter(item =>
            item.location.toLowerCase().includes(searchLocation.toLowerCase())
        );
    }, [activeCategory, searchLocation, serviceData]);

    // Group services by name for display
    const groupedServices = useMemo(() => {
        const services = new Set(filteredData.map(item => item.service));
        return Array.from(services);
    }, [filteredData]);

    const toggleMetric = (metric: string) => {
        if (selectedMetrics.includes(metric)) {
            setSelectedMetrics(selectedMetrics.filter(m => m !== metric));
        } else {
            setSelectedMetrics([...selectedMetrics, metric]);
        }
    };

    const calculatePercentile = (price: number, min: number, max: number) => {
        return ((price - min) / (max - min)) * 100;
    };

    const formatCurrency = (value: number) => {
        if (value >= 1000) {
            return `$${(value / 1000).toFixed(1)}K`;
        }
        return `$${value}`;
    };

    const getCompetitivenessLabel = (price: number, avg: number) => {
        const ratio = price / avg;
        if (ratio <= 0.85) return "Highly Competitive";
        if (ratio <= 0.95) return "Competitive";
        if (ratio <= 1.05) return "Market Rate";
        if (ratio <= 1.15) return "Premium";
        return "High-End";
    };

    const getCompetitivenessColor = (price: number, avg: number) => {
        const ratio = price / avg;
        if (ratio <= 0.85) return "text-green-600";
        if (ratio <= 0.95) return "text-green-500";
        if (ratio <= 1.05) return "text-blue-500";
        if (ratio <= 1.15) return "text-amber-500";
        return "text-red-500";
    };

    return (
        <>
            <Head>
                <title>SES | Pass & Ground Station Comparison</title>
                <meta name="description" content="Compare pass windows, ground station availability, and link margins across locations" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <div className="min-h-screen flex max-w-7xl mx-auto xl:grid xl:grid-cols-10 gap-5">
                <Nav />
                <main className="col-span-5 w-full border-x border-slate-200">
                    <Header title="Pass & Station Analysis" />

                    <div className="p-4 border-b border-slate-200">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold">Pass Window Comparison</h2>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setViewMode(viewMode === 'compact' ? 'detailed' : 'compact')}
                                    className="p-2 rounded-full hover:bg-slate-100"
                                    title={viewMode === 'compact' ? "Show detailed view" : "Show compact view"}
                                >
                                    <RiBarChartBoxLine className="h-5 w-5 text-slate-600" />
                                </button>
                                <button
                                    onClick={() => setShowFilterPanel(!showFilterPanel)}
                                    className="p-2 rounded-full hover:bg-slate-100"
                                    title="Filter options"
                                >
                                    <RiFilterLine className="h-5 w-5 text-slate-600" />
                                </button>
                                <button
                                    className="p-2 rounded-full hover:bg-slate-100"
                                    title="Export data"
                                >
                                    <RiDownload2Line className="h-5 w-5 text-slate-600" />
                                </button>
                            </div>
                        </div>

                        <p className="text-slate-600 mb-6">
                            Compare pass durations, downlink time, visibility, and station load across locations to plan optimal contact schedules.
                        </p>

                        {showFilterPanel && (
                            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-4">
                                <h3 className="font-medium mb-3">Comparison Metrics</h3>
                                <div className="flex flex-wrap gap-2">
                                    <button
                                        onClick={() => toggleMetric('price')}
                                        className={`px-3 py-1.5 text-sm rounded-md flex items-center gap-1 ${selectedMetrics.includes('price')
                                            ? 'bg-blue-100 text-blue-800 border border-blue-300'
                                            : 'bg-white border border-slate-300 text-slate-600'
                                            }`}
                                    >
                                        {selectedMetrics.includes('price') && <RiCheckboxCircleLine className="h-4 w-4" />}
                                        Price
                                    </button>
                                    <button
                                        onClick={() => toggleMetric('rating')}
                                        className={`px-3 py-1.5 text-sm rounded-md flex items-center gap-1 ${selectedMetrics.includes('rating')
                                            ? 'bg-blue-100 text-blue-800 border border-blue-300'
                                            : 'bg-white border border-slate-300 text-slate-600'
                                            }`}
                                    >
                                        {selectedMetrics.includes('rating') && <RiCheckboxCircleLine className="h-4 w-4" />}
                                        Client Ratings
                                    </button>
                                    <button
                                        onClick={() => toggleMetric('time')}
                                        className={`px-3 py-1.5 text-sm rounded-md flex items-center gap-1 ${selectedMetrics.includes('time')
                                            ? 'bg-blue-100 text-blue-800 border border-blue-300'
                                            : 'bg-white border border-slate-300 text-slate-600'
                                            }`}
                                    >
                                        {selectedMetrics.includes('time') && <RiCheckboxCircleLine className="h-4 w-4" />}
                                        Completion Time
                                    </button>
                                    <button
                                        onClick={() => toggleMetric('satisfaction')}
                                        className={`px-3 py-1.5 text-sm rounded-md flex items-center gap-1 ${selectedMetrics.includes('satisfaction')
                                            ? 'bg-blue-100 text-blue-800 border border-blue-300'
                                            : 'bg-white border border-slate-300 text-slate-600'
                                            }`}
                                    >
                                        {selectedMetrics.includes('satisfaction') && <RiCheckboxCircleLine className="h-4 w-4" />}
                                        Satisfaction
                                    </button>
                                </div>
                            </div>
                        )}

                        <div className="flex flex-wrap gap-2 mb-6">
                            <button
                                onClick={() => setActiveCategory('passes')}
                                className={`px-4 py-2 rounded-md text-sm font-medium ${activeCategory === 'it'
                                    ? 'bg-blue-100 text-blue-800 border border-blue-300'
                                    : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                                    }`}
                            >
                                LEO Passes
                            </button>
                            <button
                                onClick={() => setActiveCategory('stations')}
                                className={`px-4 py-2 rounded-md text-sm font-medium ${activeCategory === 'marketing'
                                    ? 'bg-blue-100 text-blue-800 border border-blue-300'
                                    : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                                    }`}
                            >
                                Ground Stations
                            </button>
                            <button
                                onClick={() => setActiveCategory('links')}
                                className={`px-4 py-2 rounded-md text-sm font-medium ${activeCategory === 'consulting'
                                    ? 'bg-blue-100 text-blue-800 border border-blue-300'
                                    : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                                    }`}
                            >
                                Link Budgets
                            </button>
                        </div>

                        {/* Location search bar */}
                        <div className="mb-6">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <RiMapPin2Line className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Filter by market location..."
                                    value={searchLocation}
                                    onChange={(e) => setSearchLocation(e.target.value)}
                                    className="pl-10 pr-4 py-2 w-full border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                {searchLocation && (
                                    <button
                                        onClick={() => setSearchLocation('')}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                    >
                                        <span className="text-slate-400 hover:text-slate-600">✕</span>
                                    </button>
                                )}
                            </div>

                            {/* Top markets */}
                            {!searchLocation && (
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {allLocations.slice(0, 5).map((location) => (
                                        <button
                                            key={location}
                                            onClick={() => setSearchLocation(location)}
                                            className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-700 flex items-center gap-1"
                                        >
                                            <RiMapPin2Line className="h-3 w-3" />
                                            {location}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="mb-6">
                            <h3 className="font-semibold text-lg mb-4">
                                {categoryLabels[activeCategory]}
                                {searchLocation && ` in "${searchLocation}"`}
                            </h3>

                            {filteredData.length === 0 ? (
                                <div className="bg-white border border-slate-200 rounded-lg p-8 text-center shadow-sm">
                                    <p className="text-slate-600">No market data available for this location.</p>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {groupedServices.map((serviceName) => {
                                        const serviceItems = filteredData.filter(item => item.service === serviceName);

                                        return (
                                            <div key={serviceName} className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
                                                <div className="p-4 border-b border-slate-100 bg-slate-50">
                                                    <h4 className="font-medium">{serviceName}</h4>
                                                </div>

                                                <div className="overflow-x-auto">
                                                    <table className="w-full text-sm">
                                                        <thead className="bg-slate-50 text-slate-600">
                                                            <tr>
                                                                <th className="py-2 px-4 text-left font-medium">Location</th>
                                                                {selectedMetrics.includes('price') && (
                                                                    <>
                                                                        <th className="py-2 px-4 text-right font-medium">Avg. Duration</th>
                                                                        <th className="py-2 px-4 text-right font-medium">Duration Range</th>
                                                                    </>
                                                                )}
                                                                {selectedMetrics.includes('rating') && (
                                                                    <th className="py-2 px-4 text-right font-medium">Elevation</th>
                                                                )}
                                                                {selectedMetrics.includes('time') && (
                                                                    <th className="py-2 px-4 text-right font-medium">Avg. Downlink</th>
                                                                )}
                                                                {selectedMetrics.includes('satisfaction') && (
                                                                    <th className="py-2 px-4 text-right font-medium">Station Load</th>
                                                                )}
                                                                <th className="py-2 px-4 text-right font-medium">Providers</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {serviceItems.map((item) => (
                                                                <tr key={`${item.service}-${item.location}`} className="border-t border-slate-100">
                                                                    <td className="py-3 px-4">
                                                                        <div className="flex items-center gap-2">
                                                                            <RiMapPin2Line className="h-4 w-4 text-slate-500" />
                                                                            <span className="font-medium text-slate-900">{item.location}</span>
                                                                        </div>
                                                                    </td>

                                                                    {selectedMetrics.includes('price') && (
                                                                        <>
                                                                            <td className="py-3 px-4 text-right font-medium">
                                                                                {item.avgCompletionTime}
                                                                            </td>
                                                                            <td className="py-3 px-4 text-right">
                                                                                {item.minPrice} - {item.maxPrice}
                                                                            </td>
                                                                        </>
                                                                    )}

                                                                    {selectedMetrics.includes('rating') && (
                                                                        <td className="py-3 px-4 text-right">
                                                                            <div className="flex items-center justify-end gap-1">
                                                                                <span className="font-medium">{item.avgRating.toFixed(1)}°</span>
                                                                            </div>
                                                                        </td>
                                                                    )}

                                                                    {selectedMetrics.includes('time') && (
                                                                        <td className="py-3 px-4 text-right font-medium text-slate-700">
                                                                            {item.avgCompletionTime}
                                                                        </td>
                                                                    )}

                                                                    {selectedMetrics.includes('satisfaction') && (
                                                                        <td className="py-3 px-4 text-right">
                                                                            <span className="font-medium text-green-600">
                                                                                {item.clientSatisfaction}%
                                                                            </span>
                                                                        </td>
                                                                    )}

                                                                    <td className="py-3 px-4 text-right text-slate-600">
                                                                        {item.providers}
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>

                                                {viewMode === 'detailed' && (
                                                    <div className="p-4 border-t border-slate-100">
                                                        <h5 className="font-medium text-sm mb-3">Market Rate Analysis</h5>

                                                        {serviceItems.map((item) => (
                                                            <div key={`chart-${item.service}-${item.location}`} className="mb-4 last:mb-0">
                                                                <div className="flex justify-between mb-2 items-center">
                                                                    <div className="text-sm font-medium">{item.location}</div>
                                                                    <div className="text-xs text-slate-500">{item.providers} service providers</div>
                                                                </div>

                                                                <div className="mb-3">
                                                                    <div className="flex justify-between text-xs mb-1">
                                                                        <span>{formatCurrency(item.minPrice)}</span>
                                                                        <span className="font-medium">{formatCurrency(item.avgPrice)} avg</span>
                                                                        <span>{formatCurrency(item.maxPrice)}</span>
                                                                    </div>

                                                                    <div className="h-5 bg-slate-100 rounded-full relative">
                                                                        <div
                                                                            className="absolute top-0 h-full bg-blue-100 rounded-full"
                                                                            style={{
                                                                                left: '0%',
                                                                                width: '100%',
                                                                            }}
                                                                        ></div>
                                                                        <div
                                                                            className="absolute top-0 w-2 h-full bg-blue-500"
                                                                            style={{
                                                                                left: `${calculatePercentile(item.avgPrice, item.minPrice, item.maxPrice)}%`,
                                                                                transform: 'translateX(-50%)'
                                                                            }}
                                                                        ></div>

                                                                        <div
                                                                            className="absolute top-0 h-full"
                                                                            style={{
                                                                                left: `${calculatePercentile(item.avgPrice * 0.85, item.minPrice, item.maxPrice)}%`,
                                                                            }}
                                                                        >
                                                                            <div className="w-px h-full bg-green-500"></div>
                                                                            <div className="absolute bottom-full -left-[40px] mb-1 w-20 text-center">
                                                                                <span className="text-xs font-medium text-green-600 bg-white px-1.5 py-0.5 rounded shadow-sm border border-green-100">
                                                                                    Competitive
                                                                                </span>
                                                                            </div>
                                                                        </div>

                                                                        <div
                                                                            className="absolute top-0 h-full"
                                                                            style={{
                                                                                left: `${calculatePercentile(item.avgPrice * 1.15, item.minPrice, item.maxPrice)}%`,
                                                                            }}
                                                                        >
                                                                            <div className="w-px h-full bg-red-500"></div>
                                                                            <div className="absolute bottom-full -left-[40px] mb-1 w-20 text-center">
                                                                                <span className="text-xs font-medium text-red-600 bg-white px-1.5 py-0.5 rounded shadow-sm border border-red-100">
                                                                                    Premium
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="flex flex-wrap gap-4 text-xs mt-2">
                                                                    <div>
                                                                        <span className="text-slate-500">Service Rating:</span>{' '}
                                                                        <span className="font-medium">
                                                                            {item.avgRating.toFixed(1)}
                                                                            <span className="text-amber-500 ml-1">★</span>
                                                                        </span>
                                                                    </div>
                                                                    <div>
                                                                        <span className="text-slate-500">Avg. Time to Complete:</span>{' '}
                                                                        <span className="font-medium">{item.avgCompletionTime}</span>
                                                                    </div>
                                                                    <div>
                                                                        <span className="text-slate-500">Client Satisfaction:</span>{' '}
                                                                        <span className="font-medium text-green-600">
                                                                            {item.clientSatisfaction}%
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        <div className="flex justify-between">
                            <button className="px-4 py-2 bg-slate-100 text-slate-700 font-medium rounded-md hover:bg-slate-200">
                                Export Report
                            </button>
                            <button className="px-4 py-2 bg-blue-500 text-white font-medium rounded-md hover:bg-blue-600 transition-colors">
                                Analyze Your Market Position
                            </button>
                        </div>
                    </div>
                </main>
                <aside className="col-span-3 hidden xl:flex flex-col w-[350px]">
                    <div className="sticky top-0">
                        <Search />
                        <Panel title="Market Insights" href="/insights">
                            <div className="px-4 py-2">
                                <div className="mb-3">
                                    <h4 className="text-sm font-medium mb-2">Trending Service Categories</h4>
                                    <div className="flex flex-wrap gap-2">
                                        <button className="px-3 py-1 text-sm bg-slate-100 hover:bg-slate-200 rounded-full">Cloud Migration</button>
                                        <button className="px-3 py-1 text-sm bg-slate-100 hover:bg-slate-200 rounded-full">Digital Marketing</button>
                                        <button className="px-3 py-1 text-sm bg-slate-100 hover:bg-slate-200 rounded-full">Cybersecurity</button>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-sm font-medium mb-2">Growing Markets</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {allLocations.slice(1, 6).map(location => (
                                            <button
                                                key={location}
                                                onClick={() => setSearchLocation(location)}
                                                className="px-3 py-1 text-sm bg-slate-100 hover:bg-slate-200 rounded-full flex items-center gap-1"
                                            >
                                                <RiMapPin2Line className="h-3 w-3" />
                                                {location}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Panel>
                        <Panel title="Market Opportunity" href="/opportunities">
                            <PanelItemTrends
                                title="Cloud Migration Services"
                                category="IT Services"
                                stat="High demand in 14 markets"
                                extra={<span className="text-green-600 font-medium text-xs">$10-15K</span>}
                            />
                            <PanelItemTrends
                                title="Cybersecurity Assessment"
                                category="IT Security"
                                stat="Growing 32% year over year"
                                extra={<span className="text-green-600 font-medium text-xs">$5-10K</span>}
                            />
                            <PanelItemTrends
                                title="Digital Brand Overhaul"
                                category="Marketing"
                                stat="High demand in major markets"
                                extra={<span className="text-green-600 font-medium text-xs">$12-18K</span>}
                            />
                            <PanelItemTrends
                                title="Remote Work Enablement"
                                category="Business Solutions"
                                stat="28 active RFPs"
                                extra={<span className="text-green-600 font-medium text-xs">$15-25K</span>}
                            />
                        </Panel>
                        <Footer />
                    </div>
                </aside>
            </div>
        </>
    );
}