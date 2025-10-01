import Head from 'next/head';
import Nav from '@ui/Nav';
import Header from '@ui/Header';
import Footer from '@ui/Footer';
import Search from '@ui/Search';
import Panel from '@ui/Panel';
import PanelItemTrends from '@ui/PanelItemTrends';
import { useState } from 'react';
import {
    RiSettings4Line,
    RiCheckLine,
    RiAlertFill,
    RiNotificationLine,
    RiBriefcaseLine,
    RiPriceTag3Fill,
    RiTimeLine,
    RiMapPinLine,
    RiArrowRightSLine,
    RiFilter3Line
} from 'react-icons/ri';

type NotificationType = 'all' | 'requests' | 'proposals' | 'opportunities';

interface Notification {
    id: number;
    type: 'request' | 'proposal' | 'opportunity' | 'deadline';
    user?: {
        name: string;
        username: string;
        avatar: string;
        company?: string;
    };
    service: string;
    category?: string;
    location?: string;
    content: string;
    time: string;
    read: boolean;
    status?: 'new' | 'matched' | 'expiring' | 'awarded' | 'rejected';
    price?: {
        min?: number;
        max?: number;
        savings?: number;
    };
    deadline?: string;
}

export default function Notifications() {
    const [activeTab, setActiveTab] = useState<NotificationType>('all');
    const [notifications, setNotifications] = useState<Notification[]>([
        {
            id: 1,
            type: 'request',
            user: {
                name: 'TechCorp Inc.',
                username: 'techcorp',
                avatar: 'https://images.unsplash.com/photo-1511485977113-f34c92461ad9?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
                company: 'Technology Startup'
            },
            service: 'IT Infrastructure Setup',
            category: 'Business Services',
            content: 'New service request matching your provider profile. Office IT infrastructure setup including networking, workstation configuration, and server installation.',
            time: '2m',
            read: false,
            status: 'new',
            location: 'Boston, MA',
            price: {
                min: 15000,
                max: 20000
            },
            deadline: '2025-06-25'
        },
        {
            id: 2,
            type: 'proposal',
            user: {
                name: 'Emma Garcia',
                username: 'emmag',
                avatar: 'https://images.unsplash.com/photo-1597248374161-426f0d6d2fc9?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
                company: 'Small Business Owner'
            },
            service: 'Logo Design',
            category: 'Design',
            content: 'Your proposal for custom logo design has been viewed. The client has requested additional examples of your previous branding work.',
            time: '1h',
            read: false,
            status: 'matched',
            location: 'Denver, CO',
            price: {
                min: 300,
                max: 500
            }
        },
        {
            id: 3,
            type: 'opportunity',
            service: 'Custom T-shirts with Logo',
            category: 'Merchandise',
            content: 'Based on your service profile, we found a new opportunity: A company needs 20 custom t-shirts with logo printing, similar to services you ve provided before.',
            time: '3h',
            read: true,
            location: 'San Francisco, CA',
            price: {
                min: 350,
                max: 500
            },
            status: 'new'
        },
        {
            id: 4,
            type: 'deadline',
            service: 'Honda Civic Maintenance',
            category: 'Automotive',
            content: 'DEADLINE APPROACHING: Your service proposal for vehicle maintenance is due in 24 hours. Complete your submission to stay competitive.',
            time: '6h',
            read: false,
            status: 'expiring',
            location: 'Chicago, IL',
            deadline: '2025-06-10'
        },
        {
            id: 5,
            type: 'proposal',
            user: {
                name: 'John Peterson',
                username: 'johnmechanic',
                avatar: 'https://images.unsplash.com/photo-1532123675048-773bd75df1b4?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80'
            },
            service: 'Vehicle Maintenance',
            category: 'Automotive',
            content: 'Congratulations! Your proposal for Honda Civic maintenance service has been accepted. The client has selected your bid over 13 other providers.',
            time: '8h',
            read: true,
            status: 'awarded',
            location: 'Chicago, IL',
            price: {
                savings: 75
            }
        },
        {
            id: 6,
            type: 'request',
            service: 'Website Development & SEO',
            category: 'Digital Services',
            content: 'A new service request in your area matches your expertise. Small business looking for website development and SEO optimization with ongoing maintenance.',
            time: '10h',
            read: true,
            status: 'matched',
            location: 'Austin, TX',
            price: {
                min: 2500,
                max: 3500
            },
            deadline: '2025-07-10'
        },
        {
            id: 7,
            type: 'opportunity',
            service: 'Office Cleaning Contract',
            category: 'Facility Management',
            content: 'TRENDING OPPORTUNITY: Multiple businesses in your area are requesting cleaning services. Create a competitive service package to capture this growing demand.',
            time: '1d',
            read: true,
            location: 'Portland, OR',
            price: {
                min: 1200,
                max: 2000
            },
            status: 'new'
        },
        {
            id: 8,
            type: 'proposal',
            user: {
                name: 'Downtown Legal LLC',
                username: 'downtownlegal',
                avatar: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
                company: 'Legal Services'
            },
            service: 'Office Cleaning',
            category: 'Facility Management',
            content: 'Your proposal for the 6-month office cleaning contract was not selected. The client has provided feedback on pricing and service frequency.',
            time: '2d',
            read: true,
            status: 'rejected',
            location: 'Portland, OR'
        }
    ]);

    const [showFilterModal, setShowFilterModal] = useState(false);

    // Filter notifications based on active tab
    const filteredNotifications = notifications.filter(notification => {
        if (activeTab === 'all') return true;
        if (activeTab === 'requests') return notification.type === 'request' || notification.type === 'opportunity';
        if (activeTab === 'proposals') return notification.type === 'proposal' || notification.type === 'deadline';
        if (activeTab === 'opportunities') return notification.type === 'opportunity';
        return true;
    });

    const markAllAsRead = () => {
        setNotifications(notifications.map(notification => ({ ...notification, read: true })));
    };

    return (
        <>
            <Head>
                <title>Notifications | Flare</title>
                <meta name="description" content="Your notifications about service requests, proposals, and business opportunities" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <div className="min-h-screen flex max-w-7xl mx-auto xl:grid xl:grid-cols-10 gap-5">
                <Nav />
                <main className="col-span-5 w-full border-x border-slate-200">
                    <Header title="Notifications" />

                    {/* Tabs */}
                    <div className="flex border-b border-slate-200">
                        <button
                            onClick={() => setActiveTab('all')}
                            className={`flex-1 py-4 text-center font-medium hover:bg-slate-50 ${activeTab === 'all' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-slate-500'
                                }`}
                        >
                            All
                        </button>
                        <button
                            onClick={() => setActiveTab('requests')}
                            className={`flex-1 py-4 text-center font-medium hover:bg-slate-50 ${activeTab === 'requests' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-slate-500'
                                }`}
                        >
                            Requests
                        </button>
                        <button
                            onClick={() => setActiveTab('proposals')}
                            className={`flex-1 py-4 text-center font-medium hover:bg-slate-50 ${activeTab === 'proposals' ? 'border-b-2 border-green-500 text-green-500' : 'text-slate-500'
                                }`}
                        >
                            Proposals
                        </button>
                        <button
                            onClick={() => setActiveTab('opportunities')}
                            className={`flex-1 py-4 text-center font-medium hover:bg-slate-50 ${activeTab === 'opportunities' ? 'border-b-2 border-amber-500 text-amber-500' : 'text-slate-500'
                                }`}
                        >
                            Opportunities
                        </button>
                    </div>

                    {/* Action bar */}
                    <div className="p-3 border-b border-slate-200 flex justify-between">
                        <button
                            onClick={() => setShowFilterModal(true)}
                            className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-600"
                        >
                            <RiFilter3Line className="h-4 w-4" />
                            <span>Filter</span>
                        </button>
                        <button
                            onClick={markAllAsRead}
                            className="flex items-center gap-1 text-sm font-medium text-blue-500 hover:text-blue-600"
                        >
                            <RiCheckLine className="h-4 w-4" />
                            <span>Mark all as read</span>
                        </button>
                    </div>

                    {/* Notification list */}
                    <div>
                        {filteredNotifications.length === 0 ? (
                            <div className="flex flex-col items-center justify-center p-10 text-center">
                                <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                                    <RiNotificationLine className="h-7 w-7 text-slate-500" />
                                </div>
                                <h3 className="font-bold text-lg">No notifications yet</h3>
                                <p className="text-slate-500 mt-1">When you get notifications about service requests or proposals, they ll show up here.</p>
                            </div>
                        ) : (
                            <>
                                {filteredNotifications.map((notification) => (
                                    <div
                                        key={notification.id}
                                        className={`p-4 border-b border-slate-200 ${!notification.read ? 'bg-blue-50' : ''}`}
                                    >
                                        <div className="flex gap-3">
                                            {/* Notification type icon */}
                                            <div className="shrink-0 mt-1">
                                                {notification.type === 'request' && (
                                                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                                        <RiBriefcaseLine className="h-5 w-5 text-blue-500" />
                                                    </div>
                                                )}
                                                {notification.type === 'opportunity' && (
                                                    <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                                                        <RiPriceTag3Fill className="h-5 w-5 text-amber-500" />
                                                    </div>
                                                )}
                                                {notification.type === 'proposal' && (
                                                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                                        <RiBriefcaseLine className="h-5 w-5 text-green-500" />
                                                    </div>
                                                )}
                                                {notification.type === 'deadline' && (
                                                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                                                        <RiTimeLine className="h-5 w-5 text-red-500" />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Notification content */}
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className={`font-bold ${notification.type === 'request' ? 'text-blue-600' :
                                                            notification.type === 'opportunity' ? 'text-amber-600' :
                                                                notification.type === 'proposal' ? 'text-green-600' :
                                                                    'text-red-600'
                                                        }`}>
                                                        {notification.service}
                                                    </span>
                                                    <span className="text-slate-500 text-sm">· {notification.time}</span>

                                                    {notification.status === 'new' && (
                                                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">New</span>
                                                    )}
                                                    {notification.status === 'matched' && (
                                                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Matched</span>
                                                    )}
                                                    {notification.status === 'expiring' && (
                                                        <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">Expiring</span>
                                                    )}
                                                    {notification.status === 'awarded' && (
                                                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">Awarded</span>
                                                    )}
                                                    {notification.status === 'rejected' && (
                                                        <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">Not Selected</span>
                                                    )}
                                                </div>

                                                {/* Category if available */}
                                                {notification.category && (
                                                    <div className="flex items-center gap-1 text-xs text-slate-500 mb-2">
                                                        <span className="px-2 py-0.5 bg-slate-100 rounded-full">{notification.category}</span>
                                                    </div>
                                                )}

                                                {/* Location info */}
                                                {notification.location && (
                                                    <div className="flex items-center gap-1 text-xs text-slate-500 mb-2">
                                                        <RiMapPinLine className="h-3 w-3" />
                                                        <span>{notification.location}</span>
                                                    </div>
                                                )}

                                                {/* User who made request/proposal */}
                                                {notification.user && (
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <div className="w-6 h-6 rounded-full overflow-hidden">
                                                            <img
                                                                src={notification.user.avatar}
                                                                alt={notification.user.name}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        </div>
                                                        <span className="text-sm font-medium">{notification.user.name}</span>
                                                        {notification.user.company && (
                                                            <span className="text-xs text-slate-500">({notification.user.company})</span>
                                                        )}
                                                    </div>
                                                )}

                                                {/* Main content */}
                                                <div className="text-slate-700">
                                                    {notification.content}
                                                </div>

                                                {/* Price info */}
                                                {notification.price && (
                                                    <div className="mt-2 flex items-center gap-3">
                                                        {notification.price.min && notification.price.max && (
                                                            <div className="flex items-baseline">
                                                                <span className="text-sm font-medium text-slate-700">Budget: </span>
                                                                <span className="ml-1 text-sm font-bold text-blue-600">${notification.price.min.toLocaleString()} - ${notification.price.max.toLocaleString()}</span>
                                                            </div>
                                                        )}

                                                        {notification.price.savings && (
                                                            <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">
                                                                Saved ${notification.price.savings.toLocaleString()}
                                                            </span>
                                                        )}
                                                    </div>
                                                )}

                                                {/* Deadline info */}
                                                {notification.deadline && (
                                                    <div className="mt-2 flex items-center gap-2 text-sm">
                                                        <RiTimeLine className="h-4 w-4 text-slate-500" />
                                                        <span className="text-slate-600">Deadline: {new Date(notification.deadline).toLocaleDateString()}</span>
                                                    </div>
                                                )}

                                                {/* Action buttons */}
                                                <div className="mt-3 flex flex-wrap gap-2">
                                                    {notification.type === 'request' && (
                                                        <>
                                                            <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium hover:bg-blue-200">
                                                                View Request
                                                            </button>
                                                            <button className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-medium hover:bg-blue-700">
                                                                Submit Proposal
                                                            </button>
                                                        </>
                                                    )}

                                                    {notification.type === 'opportunity' && (
                                                        <>
                                                            <button className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium hover:bg-amber-200">
                                                                View Details
                                                            </button>
                                                            <button className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-medium hover:bg-blue-700">
                                                                Create Proposal
                                                            </button>
                                                        </>
                                                    )}

                                                    {notification.type === 'proposal' && notification.status === 'matched' && (
                                                        <>
                                                            <button className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium hover:bg-green-200">
                                                                View Proposal
                                                            </button>
                                                            <button className="px-3 py-1 bg-green-600 text-white rounded-full text-xs font-medium hover:bg-green-700">
                                                                Respond to Client
                                                            </button>
                                                        </>
                                                    )}

                                                    {notification.type === 'proposal' && notification.status === 'awarded' && (
                                                        <>
                                                            <button className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium hover:bg-purple-200">
                                                                View Contract
                                                            </button>
                                                            <button className="px-3 py-1 bg-purple-600 text-white rounded-full text-xs font-medium hover:bg-purple-700">
                                                                Get Started
                                                            </button>
                                                        </>
                                                    )}

                                                    {notification.type === 'proposal' && notification.status === 'rejected' && (
                                                        <>
                                                            <button className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium hover:bg-slate-200">
                                                                View Feedback
                                                            </button>
                                                            <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium hover:bg-blue-200">
                                                                Find Similar Requests
                                                            </button>
                                                        </>
                                                    )}

                                                    {notification.type === 'deadline' && (
                                                        <>
                                                            <button className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium hover:bg-red-200">
                                                                View Submission
                                                            </button>
                                                            <button className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-medium hover:bg-blue-700">
                                                                Complete Now
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </>
                        )}
                    </div>
                </main>
                <aside className="col-span-3 hidden xl:flex flex-col w-[350px]">
                    <div className="sticky top-0">
                        <div className="p-4 bg-white border border-slate-200 rounded-lg mb-4 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-medium">Notification Settings</h3>
                                <RiSettings4Line className="w-5 h-5 text-slate-500" />
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-medium mb-2">Alert Categories</h4>
                                    <div className="space-y-2">
                                        <label className="flex items-center gap-2">
                                            <input type="checkbox" className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500" defaultChecked />
                                            <span className="text-sm">New Service Requests</span>
                                        </label>
                                        <label className="flex items-center gap-2">
                                            <input type="checkbox" className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500" defaultChecked />
                                            <span className="text-sm">Proposal Updates</span>
                                        </label>
                                        <label className="flex items-center gap-2">
                                            <input type="checkbox" className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500" defaultChecked />
                                            <span className="text-sm">Business Opportunities</span>
                                        </label>
                                        <label className="flex items-center gap-2">
                                            <input type="checkbox" className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500" defaultChecked />
                                            <span className="text-sm">Deadlines & Reminders</span>
                                        </label>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-medium mb-2">Service Categories</h4>
                                    <div className="flex flex-wrap gap-2 text-sm">
                                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full flex items-center gap-1">
                                            IT Services <button className="ml-1">×</button>
                                        </span>
                                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full flex items-center gap-1">
                                            Business Services <button className="ml-1">×</button>
                                        </span>
                                        <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-full flex items-center gap-1">
                                            + Add Category
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-medium mb-2">Location Range</h4>
                                    <div className="flex items-center gap-2">
                                        <select className="rounded-md border-slate-300 text-sm py-1 focus:border-blue-500 focus:ring-blue-500">
                                            <option>Boston, MA</option>
                                            <option>San Francisco, CA</option>
                                            <option>Chicago, IL</option>
                                            <option>Austin, TX</option>
                                        </select>
                                        <select className="rounded-md border-slate-300 text-sm py-1 focus:border-blue-500 focus:ring-blue-500">
                                            <option>25 miles</option>
                                            <option>50 miles</option>
                                            <option>100 miles</option>
                                            <option>Nationwide</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-medium mb-2">Price Range</h4>
                                    <div className="flex items-center gap-2">
                                        <div className="relative rounded-md shadow-sm">
                                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                                <span className="text-slate-500 sm:text-sm">$</span>
                                            </div>
                                            <input type="text" className="block w-full rounded-md border-0 py-1.5 pl-7 pr-3 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" placeholder="Min" defaultValue="500" />
                                        </div>
                                        <span className="text-slate-500">to</span>
                                        <div className="relative rounded-md shadow-sm">
                                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                                <span className="text-slate-500 sm:text-sm">$</span>
                                            </div>
                                            <input type="text" className="block w-full rounded-md border-0 py-1.5 pl-7 pr-3 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" placeholder="Max" defaultValue="25000" />
                                        </div>
                                    </div>
                                </div>

                                <button className="w-full py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700">
                                    Save Alert Settings
                                </button>
                            </div>
                        </div>

                        <Panel title="Recent Opportunities" href="/opportunities">
                            <PanelItemTrends
                                title="IT Infrastructure Setup"
                                category="Business Services"
                                stat="32 proposals"
                                extra={<span className="text-blue-600 font-medium text-xs">$15-20K</span>}
                            />
                            <PanelItemTrends
                                title="Custom T-shirts with Logo"
                                category="Merchandise"
                                stat="18 proposals"
                                extra={<span className="text-blue-600 font-medium text-xs">$350-500</span>}
                            />
                            <PanelItemTrends
                                title="Fleet Vehicle Maintenance"
                                category="Automotive"
                                stat="24 proposals"
                                extra={<span className="text-blue-600 font-medium text-xs">$2-5K</span>}
                            />
                            <PanelItemTrends
                                title="Website Development & SEO"
                                category="Digital Services"
                                stat="15 proposals"
                                extra={<span className="text-blue-600 font-medium text-xs">$2.5-3.5K</span>}
                            />
                        </Panel>

                        <Footer />
                    </div>
                </aside>
            </div>

            {/* Filter modal - would be better implemented with a proper modal component */}
            {showFilterModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setShowFilterModal(false)}>
                    <div className="bg-white rounded-lg p-6 max-w-md w-full" onClick={e => e.stopPropagation()}>
                        <h2 className="text-lg font-medium mb-4">Filter Notifications</h2>
                        {/* Filter options would go here */}
                        <button className="w-full py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 mt-4">
                            Apply Filters
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}