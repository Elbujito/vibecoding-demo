import Head from 'next/head';
import { useState } from 'react';
import Nav from '@ui/Nav';
import Header from '@ui/Header';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { RiCalendarCheckLine, RiTimeLine, RiChat3Line, RiStarLine, RiBookmarkLine, RiFileList3Line } from 'react-icons/ri';
import Image from 'next/image';
import Footer from '@ui/Footer';

// Define anomaly types
interface Proposal {
    id: string;
    title: string;
    client: string; // subsystem
    clientLogo: string;
    description: string;
    budget: string; // severity
    deadline: string; // next action due
    status: 'pending' | 'reviewing' | 'accepted' | 'declined' | 'expired'; // triage states
    date: string; // detected
    unreadMessages: number; // unread notes
    isRecurringClient: boolean; // recurring issue
    tags: string[];
}

// Sample data for my anomalies
const myProposals: Proposal[] = [
    {
        id: 'anom1',
        title: 'Battery Pack B Temp Spike',
        client: 'Power Subsystem',
        clientLogo: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
        description: 'Short-lived temperature spike during Fairbanks downlink; peak 46.2°C for 3 minutes.',
        budget: 'Severity: Medium',
        deadline: '2025-06-15',
        status: 'pending',
        date: '2025-05-25',
        unreadMessages: 2,
        isRecurringClient: false,
        tags: ['Telemetry', 'Thermal', 'Battery']
    },
    {
        id: 'anom2',
        title: 'S-band Command Retry Rate',
        client: 'Comms Subsystem',
        clientLogo: 'https://images.unsplash.com/photo-1569060363067-6a6b9895b35b?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
        description: 'Increased command retries observed across EU stations; link margin borderline at low elevation.',
        budget: 'Severity: Low',
        deadline: '2025-06-30',
        status: 'reviewing',
        date: '2025-05-20',
        unreadMessages: 0,
        isRecurringClient: true,
        tags: ['Commanding', 'S-band', 'Link Margin']
    },
    {
        id: 'anom3',
        title: 'Star Tracker Dropouts',
        client: 'ADCS Subsystem',
        clientLogo: 'https://images.unsplash.com/photo-1547235001-d703406d43de?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
        description: 'Intermittent star tracker dropouts causing brief pointing degradation during eclipse entry.',
        budget: 'Severity: High',
        deadline: '2025-06-10',
        status: 'accepted',
        date: '2025-05-15',
        unreadMessages: 0,
        isRecurringClient: false,
        tags: ['ADCS', 'Pointing', 'Eclipse']
    }
];

// Sample data for applied anomalies
const appliedProposals: Proposal[] = [
    {
        id: 'anom4',
        title: 'Imaging Payload Overcurrent',
        client: 'Payload Subsystem',
        clientLogo: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
        description: 'Momentary overcurrent protection triggered during high-rate imaging sequence.',
        budget: 'Severity: Medium',
        deadline: '2025-07-10',
        status: 'pending',
        date: '2025-05-22',
        unreadMessages: 1,
        isRecurringClient: false,
        tags: ['Payload', 'Power', 'Protection']
    },
    {
        id: 'anom5',
        title: 'Unexpected Reboot Event',
        client: 'OBC',
        clientLogo: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
        description: 'Single-event upset suspected; automatic recovery completed within 30s, no data loss.',
        budget: 'Severity: Low',
        deadline: '2025-06-05',
        status: 'accepted',
        date: '2025-05-18',
        unreadMessages: 3,
        isRecurringClient: true,
        tags: ['OBC', 'SEU', 'Recovery']
    },
    {
        id: 'anom6',
        title: 'GNSS Lock Loss',
        client: 'Navigation',
        clientLogo: 'https://images.unsplash.com/photo-1547318247-5e96b48c0f09?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
        description: 'Intermittent GNSS lock loss near SAA; fallback nav solution engaged.',
        budget: 'Severity: Medium',
        deadline: '2025-06-15',
        status: 'declined',
        date: '2025-05-10',
        unreadMessages: 0,
        isRecurringClient: false,
        tags: ['GNSS', 'Navigation', 'SAA']
    }
];

function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(' ');
}

const getStatusBadge = (status: string) => {
    switch (status) {
        case 'pending':
            return <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800 border border-blue-200">Pending Review</span>;
        case 'reviewing':
            return <span className="px-2 py-1 text-xs rounded-full bg-amber-100 text-amber-800 border border-amber-200">Under Review</span>;
        case 'accepted':
            return <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800 border border-green-200">Accepted</span>;
        case 'declined':
            return <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800 border border-red-200">Declined</span>;
        case 'expired':
            return <span className="px-2 py-1 text-xs rounded-full bg-slate-100 text-slate-800 border border-slate-200">Expired</span>;
        default:
            return null;
    }
};

const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

const getDaysRemaining = (deadlineString: string) => {
    const today = new Date();
    const deadline = new Date(deadlineString);
    const diffTime = deadline.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
};

export default function FollowUp() {
    const [selectedIndex, setSelectedIndex] = useState(0);

    const renderProposalList = (proposals: Proposal[]) => {
        return (
            <div className="space-y-4">
                {proposals.map((proposal) => (
                    <div key={proposal.id} className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
                        <div className="p-4">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                    <div className="h-12 w-12 relative rounded-full overflow-hidden">
                                        <Image
                                            src={proposal.clientLogo}
                                            alt={proposal.client}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="font-medium">{proposal.title}</h3>
                                        <p className="text-sm text-slate-600">{proposal.client}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {getStatusBadge(proposal.status)}
                                    {proposal.isRecurringClient && (
                                        <span className="p-1 rounded-full bg-purple-100 text-purple-800" title="Recurring Client">
                                            <RiStarLine className="w-4 h-4" />
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="mt-3 text-sm text-slate-700">{proposal.description}</div>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {proposal.tags.map(tag => (
                                    <span key={tag} className="px-2 py-1 text-xs rounded-full bg-slate-100 text-slate-800">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-4 flex items-center justify-between flex-wrap gap-3 text-sm">
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-1 text-slate-700">
                                        <RiFileList3Line className="w-4 h-4" />
                                        <span>Budget: {proposal.budget}</span>
                                    </div>

                                    <div className="flex items-center gap-1 text-slate-700">
                                        <RiCalendarCheckLine className="w-4 h-4" />
                                        <span>Submitted: {formatDate(proposal.date)}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-1 text-slate-700">
                                    <RiTimeLine className="w-4 h-4" />
                                    <span className={classNames(
                                        getDaysRemaining(proposal.deadline) <= 3 ? 'text-red-600 font-medium' : '',
                                        'whitespace-nowrap'
                                    )}>
                                        {getDaysRemaining(proposal.deadline) > 0 ?
                                            `${getDaysRemaining(proposal.deadline)} days remaining` :
                                            'Deadline passed'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-3 flex justify-between items-center border-t border-slate-200">
                            <div className="flex items-center gap-3">
                                <button className="flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-100 text-blue-800 rounded-md hover:bg-blue-200">
                                    <RiChat3Line className="w-4 h-4" />
                                    Message
                                    {proposal.unreadMessages > 0 && (
                                        <span className="ml-1 px-1.5 py-0.5 bg-blue-200 text-blue-800 rounded-full text-xs font-medium">{proposal.unreadMessages}</span>
                                    )}
                                </button>
                                <button className="flex items-center gap-1 px-3 py-1.5 text-sm bg-slate-100 text-slate-700 rounded-md hover:bg-slate-200">
                                    <RiBookmarkLine className="w-4 h-4" />
                                    Save
                                </button>
                            </div>

                            <button className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-md hover:bg-green-700">
                                View Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <>
            <Head>
                <title>SES | Anomaly Follow-up</title>
                <meta name="description" content="Triage telemetry anomalies, track follow-ups, and coordinate responses" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <div className="min-h-screen flex max-w-7xl mx-auto xl:grid xl:grid-cols-10 gap-5">
                <Nav />
                <main className="col-span-5 w-full border-x border-slate-200">
                    <Header title="Anomaly Follow-up" />

                    <div className="px-4 md:px-6 py-4">
                        <TabsPrimitive.Root value={selectedIndex === 0 ? 'my' : 'applied'} onValueChange={v => setSelectedIndex(v === 'my' ? 0 : 1)}>
                            <TabsPrimitive.List className="flex space-x-1 rounded-xl bg-slate-100 p-1 mb-6">
                                <TabsPrimitive.Trigger
                                    value="my"
                                    className={classNames(
                                        'w-full rounded-lg py-2.5 text-sm font-medium leading-5',
                                        'ring-white ring-opacity-60 focus:outline-none focus:ring-2',
                                        selectedIndex === 0
                                            ? 'bg-white text-slate-900 shadow'
                                            : 'text-slate-600 hover:bg-white/[0.12] hover:text-slate-800'
                                    )}
                                >
                                    My Proposals ({myProposals.length})
                                </TabsPrimitive.Trigger>
                                <TabsPrimitive.Trigger
                                    value="applied"
                                    className={classNames(
                                        'w-full rounded-lg py-2.5 text-sm font-medium leading-5',
                                        'ring-white ring-opacity-60 focus:outline-none focus:ring-2',
                                        selectedIndex === 1
                                            ? 'bg-white text-slate-900 shadow'
                                            : 'text-slate-600 hover:bg-white/[0.12] hover:text-slate-800'
                                    )}
                                >
                                    Applied Proposals ({appliedProposals.length})
                                </TabsPrimitive.Trigger>
                            </TabsPrimitive.List>

                            <TabsPrimitive.Content value="my">
                                {renderProposalList(myProposals)}
                            </TabsPrimitive.Content>
                            <TabsPrimitive.Content value="applied">
                                {renderProposalList(appliedProposals)}
                            </TabsPrimitive.Content>
                        </TabsPrimitive.Root>
                    </div>
                </main>

                <aside className="col-span-3 hidden xl:flex flex-col w-[350px]">
                    <div className="sticky top-0">
                        <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm mb-4">
                            <div className="p-4">
                                <h3 className="font-medium text-lg mb-3">Recurring Client Benefits</h3>
                                <ul className="space-y-3 text-sm">
                                    <li className="flex items-start gap-2">
                                        <span className="text-green-600 mt-0.5">✓</span>
                                        <span>Priority proposal review</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-green-600 mt-0.5">✓</span>
                                        <span>Extended deadline for submissions</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-green-600 mt-0.5">✓</span>
                                        <span>Advanced customization options</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-green-600 mt-0.5">✓</span>
                                        <span>Dedicated account manager</span>
                                    </li>
                                </ul>

                                <div className="mt-4 text-xs text-slate-500">
                                    A client becomes recurring after 3 completed projects
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm mb-4">
                            <div className="p-4">
                                <h3 className="font-medium text-lg mb-3">Proposal Tips</h3>
                                <ul className="space-y-3 text-sm">
                                    <li className="flex items-start gap-2">
                                        <span className="text-blue-600 mt-0.5">•</span>
                                        <span>Respond to client questions within 24 hours</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-blue-600 mt-0.5">•</span>
                                        <span>Include portfolio samples relevant to the request</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-blue-600 mt-0.5">•</span>
                                        <span>Clearly outline deliverables and timeline</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-blue-600 mt-0.5">•</span>
                                        <span>Highlight your unique value proposition</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="bg-amber-50 rounded-lg border border-amber-200 overflow-hidden shadow-sm">
                            <div className="p-4">
                                <h3 className="font-medium text-amber-800 mb-3">Upcoming Deadlines</h3>
                                <ul className="space-y-3 text-sm">
                                    {[...myProposals, ...appliedProposals]
                                        .filter(p => getDaysRemaining(p.deadline) <= 7 && getDaysRemaining(p.deadline) > 0)
                                        .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
                                        .slice(0, 3)
                                        .map(proposal => (
                                            <li key={proposal.id} className="flex items-start gap-2">
                                                <span className="text-amber-800 mt-0.5">
                                                    <RiTimeLine className="w-4 h-4" />
                                                </span>
                                                <div>
                                                    <div className="font-medium">{proposal.title}</div>
                                                    <div className="text-xs text-amber-700">
                                                        Deadline: {formatDate(proposal.deadline)} ({getDaysRemaining(proposal.deadline)} days)
                                                    </div>
                                                </div>
                                            </li>
                                        ))
                                    }
                                </ul>
                            </div>
                        </div>
                        <Footer />
                    </div>
                </aside>
            </div>
        </>
    );
}