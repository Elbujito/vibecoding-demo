import Head from 'next/head';
import Nav from '@ui/Nav';
import Header from '@ui/Header';
import Footer from '@ui/Footer';
import Search from '@ui/Search';
import PanelItem from '@ui/PanelItem';
import Panel from '@ui/Panel';
import PanelItemTrends from '@ui/PanelItemTrends';
import { useState } from 'react';
import {
    RiMapPin2Line,
    RiCalendarLine,
    RiLinkM,
    RiArrowLeftLine,
    RiSettings4Line,
    RiShieldCheckLine,
    RiMoneyDollarCircleLine,
    RiPriceTag3Fill,
    RiFileList3Line,
    RiThumbUpLine,
    RiShareLine,
    RiChat1Line,
    RiBriefcaseLine,
    RiTimeLine,
    RiCheckboxCircleLine
} from 'react-icons/ri';

export default function Profile() {
    const [activeTab, setActiveTab] = useState<'services' | 'proposals' | 'completed' | 'reviews'>('services');

    // Mock user data - in a real app, this would come from an API
    const user = {
        name: 'TechSolve IT Solutions',
        username: 'techsolve',
        avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80',
        coverPhoto: 'https://images.unsplash.com/photo-1562516155-e0c1ee44059b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        bio: 'Enterprise IT solutions provider specializing in network infrastructure, server deployment, and managed IT services for businesses of all sizes.',
        location: 'Boston, MA',
        website: 'techsolve.solutions',
        joinDate: 'March 2020',
        following: 123,
        followers: 578,
        verified: true,
        proposalsSubmitted: 87,
        projectsCompleted: 64,
        averageSavings: 18,
        responseRate: 98,
        rating: 4.9
    };

    // Mock services data
    const services = [
        {
            id: 1,
            type: 'service',
            title: 'IT Infrastructure Setup & Configuration',
            content: 'Complete office IT setup including networking equipment, server configuration, workstation deployment, and Wi-Fi optimization. Fixed pricing with 1-year support included.',
            pricing: 'Starting at $12,500',
            time: '2h',
            likes: 43,
            comments: 5,
            shares: 12,
            categories: ['Enterprise IT', 'Networking', 'Server Deployment']
        },
        {
            id: 2,
            type: 'service',
            title: 'Cloud Migration Services',
            content: 'Seamless transition from on-premise to cloud infrastructure. We handle data migration, security configuration, and staff training. AWS, Azure, and Google Cloud certified expertise.',
            pricing: 'Custom quotes based on business size',
            time: '1d',
            likes: 38,
            comments: 7,
            shares: 16,
            categories: ['Cloud Services', 'Data Migration', 'IT Consulting']
        },
        {
            id: 3,
            type: 'service',
            title: 'Managed IT Support',
            content: 'Comprehensive IT support packages for businesses. 24/7 helpdesk, proactive monitoring, security management, and regular maintenance. Monthly contracts with no long-term commitment.',
            pricing: '$75/user/month',
            time: '3d',
            likes: 26,
            comments: 4,
            shares: 9,
            categories: ['IT Support', 'Helpdesk', 'Network Management']
        }
    ];

    // Mock proposals data
    const proposals = [
        {
            id: 1,
            client: 'TechCorp Inc.',
            clientLogo: 'https://images.unsplash.com/photo-1511485977113-f34c92461ad9?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
            service: 'Office IT Infrastructure Setup',
            content: 'Comprehensive IT setup for new office location: 25 workstations, 2 servers, enterprise-grade networking, and security implementation. Includes 3-year support plan and quarterly reviews.',
            status: 'pending',
            originalBudget: 20000,
            proposedPrice: 17500,
            savings: 2500,
            time: '1w',
            deadline: '2025-06-25',
            location: 'Boston, MA',
            categories: ['Enterprise IT', 'Networking']
        },
        {
            id: 2,
            client: 'MarketBoost Agency',
            clientLogo: 'https://images.unsplash.com/photo-1642060603505-e716140d45d2?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
            service: 'Cloud Infrastructure Migration',
            content: 'Migration of MarketBoost\'s on-premises infrastructure to AWS, including web servers, databases, and development environments. Includes security hardening and team training.',
            status: 'accepted',
            originalBudget: 15000,
            proposedPrice: 14200,
            savings: 800,
            time: '2w',
            deadline: '2025-07-10',
            location: 'Austin, TX',
            categories: ['Cloud Migration', 'AWS', 'Training']
        },
        {
            id: 3,
            client: 'Downtown Legal LLC',
            clientLogo: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
            service: 'Secure Document Management System',
            content: 'Implementation of secure document management system with version control, audit trails, and legal compliance features. Includes migration from legacy systems and staff training.',
            status: 'rejected',
            originalBudget: 12000,
            proposedPrice: 11500,
            feedback: 'Selected a competitor with industry-specific legal document management expertise.',
            time: '3w',
            location: 'Portland, OR',
            categories: ['Document Management', 'Security', 'Legal IT']
        }
    ];

    // Mock completed projects
    const completed = [
        {
            id: 1,
            client: 'Emma\'s Design Studio',
            clientLogo: 'https://images.unsplash.com/photo-1597248374161-426f0d6d2fc9?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
            service: 'Creative Workspace IT Setup',
            content: 'Deployed complete IT infrastructure for design studio: high-performance workstations, color-calibrated displays, NAS storage system, and collaborative software suite. Finished 3 days ahead of schedule.',
            originalBudget: 18500,
            finalCost: 18500,
            rating: 5,
            clientFeedback: 'TechSolve understood our unique needs as a creative business. The setup has dramatically improved our workflow.',
            time: '2m',
            location: 'Denver, CO',
            metrics: ['Improved rendering times by 45%', '8TB secure storage solution', 'Creative software optimization']
        },
        {
            id: 2,
            client: 'GlobalHealth Medical',
            clientLogo: 'https://images.unsplash.com/photo-1551076805-e1869033e561?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
            service: 'HIPAA-Compliant IT Infrastructure',
            content: 'Implemented secure, HIPAA-compliant IT system for medical practice: encrypted communications, secure patient portal, electronic records system integration, and staff security training.',
            originalBudget: 35000,
            finalCost: 32500,
            savings: 2500,
            rating: 4.9,
            clientFeedback: 'TechSolve\'s expertise in healthcare compliance was invaluable. Our systems passed audit with flying colors.',
            time: '4m',
            location: 'Chicago, IL',
            metrics: ['100% HIPAA compliance', 'Patient portal with 87% adoption rate', '24/7 secure access']
        }
    ];

    // Mock reviews
    const reviews = [
        {
            id: 1,
            client: 'John Peterson',
            clientLogo: 'https://images.unsplash.com/photo-1532123675048-773bd75df1b4?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
            service: 'IT Support Services',
            content: 'TechSolve has been our IT partner for over two years. Their response times are exceptional, and they ve helped us avoid several potential security issues before they became problems.',
            rating: 5,
            time: '2w',
            location: 'Chicago, IL'
        },
        {
            id: 2,
            client: 'Sarah Johnson',
            clientLogo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
            service: 'Office Network Upgrade',
            content: 'They performed a complete overhaul of our office network with minimal disruption to our business operations. The improved speed and reliability have been noticeable immediately.',
            rating: 4.8,
            time: '1m',
            location: 'Seattle, WA'
        },
        {
            id: 3,
            client: 'TechCorp Inc.',
            clientLogo: 'https://images.unsplash.com/photo-1511485977113-f34c92461ad9?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
            service: 'Server Migration & Virtualization',
            content: 'TechSolve handled our complex server migration with impressive expertise. They moved our legacy systems to a virtualized environment with zero data loss and minimal downtime.',
            rating: 5,
            time: '3m',
            location: 'Boston, MA'
        }
    ];

    return (
        <>
            <Head>
                <title>{user.name} (@{user.username}) | Flare</title>
                <meta name="description" content={`${user.name} - ${user.bio.substring(0, 150)}`} />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <div className="min-h-screen flex max-w-7xl mx-auto xl:grid xl:grid-cols-10 gap-5">
                <Nav />
                <main className="col-span-5 w-full border-x border-slate-200">
                    <Header title="Business Profile" />

                    <div className="px-4 md:px-6 py-4">
                        <button className="p-2 hover:bg-slate-100 rounded-full">
                            <RiArrowLeftLine className="h-5 w-5" />
                        </button>
                        <div>
                            <h1 className="font-bold text-xl">{user.name}</h1>
                            <p className="text-sm text-slate-500">Service Provider</p>
                        </div>
                    </div>

                    {/* Cover photo */}
                    <div className="h-48 bg-slate-200 relative">
                        <img
                            src={user.coverPhoto}
                            alt=""
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Profile info */}
                    <div className="px-4 pb-4 border-b border-slate-200">
                        <div className="flex justify-between">
                            <div className="relative -mt-14">
                                <div className="w-28 h-28 rounded-full border-4 border-white overflow-hidden">
                                    <img
                                        src={user.avatar}
                                        alt={user.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                            <div className="pt-4">
                                <button className="px-4 py-1.5 border border-slate-300 font-medium rounded-full hover:bg-slate-50">
                                    Edit profile
                                </button>
                            </div>
                        </div>

                        <div className="mt-3">
                            <div className="flex items-center gap-1">
                                <h2 className="font-bold text-xl">{user.name}</h2>
                                {user.verified && (
                                    <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.688 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z" />
                                    </svg>
                                )}
                            </div>
                            <p className="text-slate-500">@{user.username}</p>
                            <p className="mt-3">{user.bio}</p>

                            <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-sm text-slate-500">
                                {user.location && (
                                    <div className="flex items-center gap-1">
                                        <RiMapPin2Line className="h-4 w-4" />
                                        <span>{user.location}</span>
                                    </div>
                                )}
                                {user.website && (
                                    <div className="flex items-center gap-1">
                                        <RiLinkM className="h-4 w-4" />
                                        <a href={`https://${user.website}`} className="text-blue-500 hover:underline">
                                            {user.website}
                                        </a>
                                    </div>
                                )}
                                <div className="flex items-center gap-1">
                                    <RiCalendarLine className="h-4 w-4" />
                                    <span>Member since {user.joinDate}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <RiShieldCheckLine className="h-4 w-4 text-blue-500" />
                                    <span className="text-blue-600 font-medium">Verified Business</span>
                                </div>
                            </div>

                            <div className="flex gap-5 mt-3 text-sm">
                                <a href="#" className="hover:underline">
                                    <span className="font-bold">{user.following}</span> <span className="text-slate-500">Following</span>
                                </a>
                                <a href="#" className="hover:underline">
                                    <span className="font-bold">{user.followers}</span> <span className="text-slate-500">Followers</span>
                                </a>
                            </div>

                            {/* Business metrics */}
                            <div className="mt-4 bg-slate-50 p-3 rounded-lg border border-slate-100">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="flex items-center">
                                        <span className="text-amber-500">★</span>
                                        <span className="text-amber-500">★</span>
                                        <span className="text-amber-500">★</span>
                                        <span className="text-amber-500">★</span>
                                        <span className="text-amber-500">★</span>
                                    </div>
                                    <span className="font-bold">{user.rating}</span>
                                    <span className="text-slate-500">rating from clients</span>
                                </div>
                                <div className="grid grid-cols-3 gap-2 text-center text-sm">
                                    <div className="p-2 bg-white rounded border border-slate-200">
                                        <div className="text-blue-600 font-bold">{user.proposalsSubmitted}</div>
                                        <div className="text-slate-500">Proposals Submitted</div>
                                    </div>
                                    <div className="p-2 bg-white rounded border border-slate-200">
                                        <div className="text-green-600 font-bold">{user.projectsCompleted}</div>
                                        <div className="text-slate-500">Projects Completed</div>
                                    </div>
                                    <div className="p-2 bg-white rounded border border-slate-200">
                                        <div className="text-purple-600 font-bold">{user.averageSavings}%</div>
                                        <div className="text-slate-500">Average Client Savings</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-slate-200">
                        <button
                            onClick={() => setActiveTab('services')}
                            className={`flex-1 py-4 text-center font-medium hover:bg-slate-50 ${activeTab === 'services' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-slate-500'
                                }`}
                        >
                            Services
                        </button>
                        <button
                            onClick={() => setActiveTab('proposals')}
                            className={`flex-1 py-4 text-center font-medium hover:bg-slate-50 ${activeTab === 'proposals' ? 'border-b-2 border-green-500 text-green-500' : 'text-slate-500'
                                }`}
                        >
                            Proposals
                        </button>
                        <button
                            onClick={() => setActiveTab('completed')}
                            className={`flex-1 py-4 text-center font-medium hover:bg-slate-50 ${activeTab === 'completed' ? 'border-b-2 border-purple-500 text-purple-500' : 'text-slate-500'
                                }`}
                        >
                            Completed
                        </button>
                        <button
                            onClick={() => setActiveTab('reviews')}
                            className={`flex-1 py-4 text-center font-medium hover:bg-slate-50 ${activeTab === 'reviews' ? 'border-b-2 border-amber-500 text-amber-500' : 'text-slate-500'
                                }`}
                        >
                            Reviews
                        </button>
                    </div>

                    {/* Services Tab */}
                    {activeTab === 'services' && (
                        <div>
                            {services.map((service) => (
                                <div key={service.id} className="p-4 border-b border-slate-200">
                                    <div className="flex gap-3">
                                        <div className="shrink-0">
                                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                                <RiBriefcaseLine className="w-6 h-6 text-blue-500" />
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-1">
                                                <span className="font-bold">{user.name}</span>
                                                {user.verified && (
                                                    <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.688 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z" />
                                                    </svg>
                                                )}
                                                <span className="text-slate-500">@{user.username}</span>
                                                <span className="text-slate-500">·</span>
                                                <span className="text-slate-500">{service.time}</span>
                                            </div>

                                            {/* Service categories */}
                                            <div className="mt-1 mb-2">
                                                <div className="flex flex-wrap gap-2">
                                                    <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">
                                                        <RiBriefcaseLine className="h-3 w-3" />
                                                        <span>Service Offering</span>
                                                    </span>
                                                    {service.categories.map((category, index) => (
                                                        <span key={index} className="inline-flex items-center text-xs px-2 py-0.5 bg-slate-100 text-slate-700 rounded-full">
                                                            {category}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <h3 className="text-lg font-bold text-slate-900">{service.title}</h3>
                                            <p className="mt-2 text-slate-700">{service.content}</p>

                                            {/* Pricing */}
                                            <div className="mt-3 flex items-center gap-2">
                                                <RiMoneyDollarCircleLine className="w-5 h-5 text-green-600" />
                                                <span className="font-medium text-green-700">{service.pricing}</span>
                                            </div>

                                            <div className="mt-3 flex justify-between text-slate-500 text-sm max-w-md">
                                                <button className="flex items-center gap-1 hover:text-blue-500">
                                                    <RiChat1Line className="h-4 w-4" />
                                                    <span>{service.comments}</span>
                                                </button>
                                                <button className="flex items-center gap-1 hover:text-green-500">
                                                    <RiShareLine className="h-4 w-4" />
                                                    <span>{service.shares}</span>
                                                </button>
                                                <button className="flex items-center gap-1 hover:text-red-500">
                                                    <RiThumbUpLine className="h-4 w-4" />
                                                    <span>{service.likes}</span>
                                                </button>
                                            </div>

                                            <div className="mt-3">
                                                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                                                    Request Quote
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Proposals Tab */}
                    {activeTab === 'proposals' && (
                        <div>
                            {proposals.map((proposal) => (
                                <div key={proposal.id} className="p-4 border-b border-slate-200">
                                    <div className="flex gap-3">
                                        <div className="shrink-0">
                                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                                <RiFileList3Line className="w-6 h-6 text-green-500" />
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded-full overflow-hidden">
                                                        <img src={proposal.clientLogo} alt={proposal.client} className="w-full h-full object-cover" />
                                                    </div>
                                                    <div>
                                                        <span className="font-medium">{proposal.client}</span>
                                                        <div className="flex items-center gap-1 text-xs text-slate-500">
                                                            <RiMapPin2Line className="h-3 w-3" />
                                                            <span>{proposal.location}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div>
                                                    {proposal.status === 'pending' && (
                                                        <span className="px-2 py-1 bg-amber-100 text-amber-800 text-xs rounded-full">Pending</span>
                                                    )}
                                                    {proposal.status === 'accepted' && (
                                                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Accepted</span>
                                                    )}
                                                    {proposal.status === 'rejected' && (
                                                        <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">Not Selected</span>
                                                    )}
                                                </div>
                                            </div>

                                            <h3 className="text-lg font-bold text-slate-900">{proposal.service}</h3>

                                            {/* Proposal categories */}
                                            <div className="mt-1 mb-2">
                                                <div className="flex flex-wrap gap-2">
                                                    {proposal.categories.map((category, index) => (
                                                        <span key={index} className="inline-flex items-center text-xs px-2 py-0.5 bg-slate-100 text-slate-700 rounded-full">
                                                            {category}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <p className="mt-2 text-slate-700">{proposal.content}</p>

                                            {/* Pricing and savings */}
                                            <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                                                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                                                    <div>
                                                        <div className="text-xs text-slate-500">Client Budget</div>
                                                        <div className="font-medium">${proposal.originalBudget.toLocaleString()}</div>
                                                    </div>
                                                    <div>
                                                        <div className="text-xs text-slate-500">Your Proposal</div>
                                                        <div className="font-medium text-green-700">${proposal.proposedPrice.toLocaleString()}</div>
                                                    </div>
                                                    {proposal.savings && (
                                                        <div>
                                                            <div className="text-xs text-slate-500">Client Savings</div>
                                                            <div className="font-medium text-green-700">${proposal.savings.toLocaleString()} ({((proposal.savings / proposal.originalBudget) * 100).toFixed(1)}%)</div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Deadline info */}
                                            {proposal.deadline && (
                                                <div className="mt-2 flex items-center gap-2 text-sm">
                                                    <RiTimeLine className="h-4 w-4 text-slate-500" />
                                                    <span className="text-slate-600">Deadline: {new Date(proposal.deadline).toLocaleDateString()}</span>
                                                </div>
                                            )}

                                            {/* Feedback if rejected */}
                                            {proposal.status === 'rejected' && proposal.feedback && (
                                                <div className="mt-3 p-3 bg-red-50 border border-red-100 rounded-md">
                                                    <div className="text-xs text-red-800 font-medium mb-1">Client Feedback:</div>
                                                    <p className="text-sm text-red-800">{proposal.feedback}</p>
                                                </div>
                                            )}

                                            <div className="mt-3 flex justify-between">
                                                <span className="text-sm text-slate-500">Submitted {proposal.time} ago</span>
                                                <div className="space-x-2">
                                                    {proposal.status === 'pending' && (
                                                        <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700">
                                                            Edit Proposal
                                                        </button>
                                                    )}
                                                    {proposal.status === 'accepted' && (
                                                        <button className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700">
                                                            Start Project
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Completed Projects Tab */}
                    {activeTab === 'completed' && (
                        <div>
                            {completed.map((project) => (
                                <div key={project.id} className="p-4 border-b border-slate-200">
                                    <div className="flex gap-3">
                                        <div className="shrink-0">
                                            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                                                <RiCheckboxCircleLine className="w-6 h-6 text-purple-500" />
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded-full overflow-hidden">
                                                        <img src={project.clientLogo} alt={project.client} className="w-full h-full object-cover" />
                                                    </div>
                                                    <div>
                                                        <span className="font-medium">{project.client}</span>
                                                        <div className="flex items-center gap-1 text-xs text-slate-500">
                                                            <RiMapPin2Line className="h-3 w-3" />
                                                            <span>{project.location}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center">
                                                    <span className="text-amber-500">★</span>
                                                    <span className="text-amber-500">★</span>
                                                    <span className="text-amber-500">★</span>
                                                    <span className="text-amber-500">★</span>
                                                    <span className="text-amber-500">★</span>
                                                    <span className="ml-1 text-sm font-medium">{project.rating}</span>
                                                </div>
                                            </div>

                                            <h3 className="text-lg font-bold text-slate-900">{project.service}</h3>
                                            <p className="mt-2 text-slate-700">{project.content}</p>

                                            {/* Budget and savings */}
                                            <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                                                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                                                    <div>
                                                        <div className="text-xs text-slate-500">Original Budget</div>
                                                        <div className="font-medium">${project.originalBudget.toLocaleString()}</div>
                                                    </div>
                                                    <div>
                                                        <div className="text-xs text-slate-500">Final Cost</div>
                                                        <div className="font-medium text-green-700">${project.finalCost.toLocaleString()}</div>
                                                    </div>
                                                    {project.savings && (
                                                        <div>
                                                            <div className="text-xs text-slate-500">Client Savings</div>
                                                            <div className="font-medium text-green-700">${project.savings.toLocaleString()}</div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Performance metrics */}
                                            {project.metrics && (
                                                <div className="mt-3">
                                                    <h4 className="text-sm font-medium">Project Outcomes</h4>
                                                    <ul className="mt-1 space-y-1">
                                                        {project.metrics.map((metric, index) => (
                                                            <li key={index} className="text-sm text-slate-700 flex items-start gap-1">
                                                                <RiCheckboxCircleLine className="h-4 w-4 text-green-600 mt-0.5" />
                                                                <span>{metric}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {/* Client feedback */}
                                            <div className="mt-3 p-3 bg-amber-50 border border-amber-100 rounded-md">
                                                <div className="text-xs text-amber-800 font-medium mb-1">Client Feedback:</div>
                                                <p className="text-sm italic text-slate-700">{project.clientFeedback}</p>
                                            </div>

                                            <div className="mt-3 flex justify-between">
                                                <span className="text-sm text-slate-500">Completed {project.time} ago</span>
                                                <div className="space-x-2">
                                                    <button className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-md hover:bg-slate-200">
                                                        View Case Study
                                                    </button>
                                                    <button className="px-3 py-1 bg-purple-600 text-white text-sm rounded-md hover:bg-purple-700">
                                                        Request Testimonial
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Reviews Tab */}
                    {activeTab === 'reviews' && (
                        <div>
                            {reviews.map((review) => (
                                <div key={review.id} className="p-4 border-b border-slate-200">
                                    <div className="flex gap-3">
                                        <div className="shrink-0">
                                            <div className="w-12 h-12 rounded-full overflow-hidden">
                                                <img src={review.clientLogo} alt={review.client} className="w-full h-full object-cover" />
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <div className="font-bold">{review.client}</div>
                                                    <div className="text-sm text-slate-500">{review.service}</div>
                                                </div>
                                                <div className="flex items-center">
                                                    <span className="text-amber-500">★</span>
                                                    <span className="text-amber-500">★</span>
                                                    <span className="text-amber-500">★</span>
                                                    <span className="text-amber-500">★</span>
                                                    <span className="text-amber-500">★</span>
                                                    <span className="ml-1 text-sm font-medium">{review.rating}</span>
                                                </div>
                                            </div>

                                            <div className="mt-2">
                                                <p className="text-slate-700 italic">{review.content}</p>
                                            </div>

                                            <div className="mt-3 text-sm text-slate-500 flex justify-between">
                                                <div className="flex items-center gap-2">
                                                    <span>Posted {review.time} ago</span>
                                                    <span>•</span>
                                                    <div className="flex items-center gap-1">
                                                        <RiMapPin2Line className="h-3 w-3" />
                                                        <span>{review.location}</span>
                                                    </div>
                                                </div>
                                                <button className="text-blue-600 hover:underline">
                                                    Thank Client
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </main>
                <aside className="col-span-3 hidden xl:flex flex-col w-[350px]">
                    <div className="sticky top-0">

                        <Search />
                        <Panel title="Business Analytics" href="/">
                                <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm mb-4">

                                    <div>
                                        <div className="flex justify-between items-center mb-1">
                                            <h4 className="text-sm font-medium">Proposal Success Rate</h4>
                                            <span className="text-sm font-bold text-green-600">74%</span>
                                        </div>
                                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-green-500 w-3/4 rounded-full"></div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex justify-between items-center mb-1">
                                            <h4 className="text-sm font-medium">Average Client Savings</h4>
                                            <span className="text-sm font-bold text-green-600">18%</span>
                                        </div>
                                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-500 rounded-full" style={{ width: '18%' }}></div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex justify-between items-center mb-1">
                                            <h4 className="text-sm font-medium">Client Retention</h4>
                                            <span className="text-sm font-bold text-green-600">92%</span>
                                        </div>
                                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-purple-500 w-[92%] rounded-full"></div>
                                        </div>
                                    </div>

                                    <div className="pt-2">
                                        <button className="w-full py-2 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-md">
                                            View Full Analytics
                                        </button>
                                    </div>
                                </div>
                        </Panel>
                        <Panel title="Matching Opportunities" href="/opportunities">
                            <PanelItemTrends
                                title="IT Infrastructure Setup"
                                category="Business Services"
                                stat="32 quotes requested"
                                extra={<span className="text-green-600 font-medium text-xs">$15-20K</span>}
                            />
                            <PanelItemTrends
                                title="Network Security Audit"
                                category="IT Security"
                                stat="8 quotes requested"
                                extra={<span className="text-green-600 font-medium text-xs">$5-8K</span>}
                            />
                            <PanelItemTrends
                                title="Cloud Migration Project"
                                category="IT Infrastructure"
                                stat="12 quotes requested"
                                extra={<span className="text-green-600 font-medium text-xs">$10-15K</span>}
                            />
                        </Panel>
                        <Panel title="Popular Service Categories" href="/categories">
                            <PanelItemTrends
                                title="IT Infrastructure"
                                category="Business Technology"
                                stat="+28% demand this month"
                            />
                            <PanelItemTrends
                                title="Cybersecurity"
                                category="Business Technology"
                                stat="+35% demand this month"
                            />
                            <PanelItemTrends
                                title="Cloud Services"
                                category="Business Technology"
                                stat="+42% demand this month"
                            />
                        </Panel>
                        <Footer />
                    </div>
                </aside>
            </div>
        </>
    );
}