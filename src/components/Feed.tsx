import Image from 'next/image';
import Post from '@ui/Post';
import { ReactNode } from 'react';
import { Suspense } from 'react';
import { RiMapPin2Line, RiTimeLine, RiMoneyDollarCircleLine, RiCheckboxCircleLine } from 'react-icons/ri';

interface PostItem {
  name: string;
  username: string;
  content: string;
  description: string;
  date: string;
  src: string;
  following: string;
  followers: string;
  initials: string;
  image?: ReactNode;
  tag: 'request' | 'proposal' | 'completed';
  location?: string;
  budget?: string;
  bids?: string;
  deadline?: string;
  savings?: string;
  companyType?: string;
  rating?: string;
}

const items: PostItem[] = [
  {
    name: 'TechCorp Inc.',
    username: 'techcorp',
    following: '249',
    followers: '663',
    content: 'Office IT Infrastructure Setup Needed',
    description:
      'Looking for a provider to set up our new office network infrastructure. Need 25 workstations configured, server installation, and reliable WiFi throughout 3000 sq ft space. Budget range $15-20K. Timeline: within 30 days.',
    date: '1h',
    src: 'https://images.unsplash.com/photo-1511485977113-f34c92461ad9?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
    initials: 'TC',
    tag: 'request',
    location: 'Boston, MA',
    budget: '$15-20K',
    bids: '32',
    deadline: '2025-06-25',
    companyType: 'Technology Startup',
    image: (
      <div className="w-full relative -z-10 h-80 mb-4">
        <Image
          fill={true}
          style={{ objectFit: 'cover' }}
          className="rounded-3xl"
          src="https://images.unsplash.com/photo-1520333789090-1afc82db536a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2532&q=80"
          alt="Office server room"
        />
      </div>
    ),
  },
  {
    name: 'John Peterson',
    username: 'johnmechanic',
    following: '138',
    followers: '2,218',
    content: 'Personal Vehicle Maintenance Service',
    description: 'Need full maintenance for Honda Civic 2019 including oil change, brake inspection, and transmission check. Looking for certified mechanics with fair pricing and transparent service explanation.',
    date: '2h',
    src: 'https://images.unsplash.com/photo-1532123675048-773bd75df1b4?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
    initials: 'JP',
    tag: 'request',
    location: 'Chicago, IL',
    budget: '$200-350',
    bids: '14',
    deadline: '2025-06-10',
    companyType: 'Individual Customer',
  },
  {
    name: 'TechSolve IT Solutions',
    username: 'techsolve',
    following: '866',
    followers: '1001',
    content: 'Proposal: Office IT Infrastructure Setup',
    description:
      'We can deliver complete office IT setup for TechCorp Inc. with enterprise-grade equipment, 3-year warranty on all hardware, and 24/7 support package. Our team has completed similar projects for 50+ businesses in the Boston area.',
    date: '3h',
    src: 'https://images.unsplash.com/photo-1614644147798-f8c0fc9da7f6?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
    initials: 'TS',
    tag: 'proposal',
    location: 'Boston, MA',
    savings: '$2,500',
    rating: '4.9',
    companyType: 'IT Service Provider',
  },
  {
    name: 'PrintPro Custom Apparel',
    username: 'printpro',
    following: '668',
    followers: '1985',
    content: 'Proposal: Custom T-shirts with Company Logo',
    description: 'We can deliver 20 high-quality custom t-shirts with your logo in various sizes. Premium cotton material, vibrant printing, and quick 5-day turnaround. Our portfolio includes work for local startups and Fortune 500 companies.',
    date: '4h',
    src: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
    initials: 'PP',
    tag: 'proposal',
    location: 'San Francisco, CA',
    savings: '$120',
    rating: '4.7',
    companyType: 'Merchandise Supplier',
  },
  {
    name: 'Sarah Johnson',
    username: 'sarahjohnson',
    following: '256',
    followers: '148',
    content: 'Tesla Model 3 Maintenance Request',
    description: 'Recently purchased Tesla Model 3 needs first maintenance check. Looking for EV-certified mechanics in Seattle area who can handle Tesla-specific diagnostics and maintenance requirements.',
    date: '5h',
    src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
    initials: 'SJ',
    tag: 'request',
    location: 'Seattle, WA',
    budget: '$150-300',
    bids: '8',
    deadline: '2025-06-15',
    companyType: 'Individual Customer',
  },
  {
    name: 'MarketBoost Agency',
    username: 'marketboost',
    following: '232',
    followers: '89',
    content: 'Website Development & SEO Service Completed',
    description: 'Successfully delivered complete website redesign and SEO optimization for client. 40% increase in organic traffic within first month, mobile-responsive design, and full content management system implementation.',
    date: '6h',
    src: 'https://images.unsplash.com/photo-1642060603505-e716140d45d2?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
    initials: 'MB',
    tag: 'completed',
    location: 'Austin, TX',
    savings: '$1,800',
    rating: '4.8',
    companyType: 'Marketing Agency',
  },
  {
    name: 'Emma Garcia',
    username: 'emmag',
    following: '186',
    followers: '90',
    content: 'Custom Logo Design Needed',
    description: 'Starting new wellness business and need professional logo design. Looking for modern, clean aesthetic with calming colors. Need source files and usage guidelines included.',
    date: '7h',
    src: 'https://images.unsplash.com/photo-1597248374161-426f0d6d2fc9?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
    initials: 'EG',
    tag: 'request',
    location: 'Denver, CO',
    budget: '$300-500',
    bids: '26',
    deadline: '2025-06-20',
    companyType: 'Small Business Owner',
  },
  {
    name: 'AutoCare Mechanics',
    username: 'autocare',
    following: '56',
    followers: '24',
    content: 'Proposal: Honda Civic Maintenance Service',
    description: 'Our certified mechanics can perform all requested maintenance on your Honda Civic. We offer transparent pricing, detailed service reports, and courtesy vehicle inspection. Available as soon as next week.',
    date: '8h',
    src: '',
    initials: 'AC',
    tag: 'proposal',
    location: 'Chicago, IL',
    savings: '$75',
    rating: '4.6',
    companyType: 'Automotive Service',
  },
  {
    name: 'CleanPro Services',
    username: 'cleanpro',
    following: '56',
    followers: '23',
    content: 'Office Cleaning Service Completed',
    description: 'Successfully completed 6-month office cleaning contract for downtown law firm. Daily cleaning, sanitization of high-touch surfaces, and waste management. Client has renewed for another year with expanded services.',
    date: '9h',
    src: 'https://images.unsplash.com/photo-1597004897768-c503466472cc?ixlib=rb-1.2.1&w=128&h=128&dpr=2&q=80',
    initials: 'CP',
    tag: 'completed',
    location: 'Portland, OR',
    savings: '$350',
    rating: '4.5',
    companyType: 'Cleaning Service',
    image: (
      <div className="w-full relative -z-10 h-80 mb-4">
        <Image
          fill={true}
          style={{ objectFit: 'cover' }}
          className="rounded-3xl"
          src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?ixlib=rb-4.0.3&auto=format&fit=crop&w=2532&q=80"
          alt="Clean office space"
        />
      </div>
    ),
  },
];

const formatDaysLeft = (deadline: string) => {
  const today = new Date();
  const deadlineDate = new Date(deadline);
  const diffTime = deadlineDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

const Feed = () => (
  <Suspense fallback={<Loading />}>
    <ul className="[&_p:last-child]:text-slate-500 [&_p:first-child]:text-lg divide-y divide-slate-200">
      {items.map(
        (
          {
            name,
            username,
            content,
            date,
            src,
            initials,
            image,
            following,
            followers,
            description,
            tag,
            location,
            budget,
            bids,
            deadline,
            savings,
            companyType,
            rating
          },
          i,
        ) => (
          <li key={`username-${i}`} className="p-4 relative">
            {/* Tag buttons positioned vertically on the right */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              {tag === 'request' && (
                <button className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 border border-blue-300 text-blue-800 hover:bg-blue-200 transition-colors">
                  Service Request
                </button>
              )}
              {tag === 'proposal' && (
                <button className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 border border-green-300 text-green-800 hover:bg-green-200 transition-colors">
                  Business Proposal
                </button>
              )}
              {tag === 'completed' && (
                <button className="px-3 py-1 rounded-full text-sm font-medium bg-purple-100 border border-purple-300 text-purple-800 hover:bg-purple-200 transition-colors">
                  Completed
                </button>
              )}
              {rating && (
                <div className="flex items-center justify-center gap-1 text-sm font-medium text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  <RiCheckboxCircleLine className="w-4 h-4" />
                  {rating}★
                </div>
              )}
            </div>

            {/* Meta data badges with more space at top to avoid overlap with tag buttons */}
            <div className="mb-2 mt-8 flex flex-wrap items-center gap-2">
              {location && (
                <span className="flex items-center gap-1 text-sm text-slate-600">
                  <RiMapPin2Line className="w-4 h-4" />
                  {location}
                </span>
              )}
              {deadline && tag === 'request' && (
                <span className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-amber-50 border border-amber-200 text-amber-800">
                  <RiTimeLine className="w-4 h-4" />
                  {formatDaysLeft(deadline)} days left
                </span>
              )}
              {savings && tag !== 'request' && (
                <span className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-green-50 border border-green-200 text-green-800">
                  <RiMoneyDollarCircleLine className="w-4 h-4" />
                  Savings: {savings}
                </span>
              )}
              {budget && (
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-slate-100 border border-slate-300 text-slate-800">
                  Budget: {budget}
                </span>
              )}
              {bids && (
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-amber-100 border border-amber-300 text-amber-800">
                  {bids} Proposals
                </span>
              )}
            </div>

            <Post
              name={name}
              username={username}
              content={content}
              date={date}
              src={src}
              initials={initials}
              description={description}
              followers={followers}
              following={following}
            >
              {image}
              <div className="mt-4 flex flex-wrap gap-3 justify-between items-center">
                <div className="flex flex-wrap gap-2">
                  {tag === 'request' && (
                    <button className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                        <path d="M6.25 12.5H4V8H6.25V6.5H4C3.17157 6.5 2.5 7.17157 2.5 8V12.5C2.5 13.3284 3.17157 14 4 14H6.25V12.5ZM9.75 9L12.75 12H9.75V9ZM20 6.5H10.75V14H20C20.8284 14 21.5 13.3284 21.5 12.5V8C21.5 7.17157 20.8284 6.5 20 6.5ZM12.0858 15.5H11V21.5H19C19.8284 21.5 20.5 20.8284 20.5 20V15.5H12.0858ZM8.5 20C8.5 20.8284 7.82843 21.5 7 21.5H5C4.17157 21.5 3.5 20.8284 3.5 20V15.5H8.5V20Z"></path>
                      </svg>
                      Submit Proposal
                    </button>
                  )}
                  {tag === 'proposal' && (
                    <button className="flex items-center gap-1.5 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                        <path d="M11.7 15.3C12.1 15.7 12.9 15.7 13.3 15.3L20.3 8.3C20.7 7.9 20.7 7.1 20.3 6.7C19.9 6.3 19.1 6.3 18.7 6.7L12.5 12.9L8.3 8.7C7.9 8.3 7.1 8.3 6.7 8.7C6.3 9.1 6.3 9.9 6.7 10.3L11.7 15.3ZM5 2C3.3 2 2 3.3 2 5V19C2 20.7 3.3 22 5 22H19C20.7 22 22 20.7 22 19V5C22 3.3 20.7 2 19 2H5Z"></path>
                      </svg>
                      Review Proposal
                    </button>
                  )}
                  {tag === 'completed' && (
                    <button className="flex items-center gap-1.5 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                        <path d="M7 18H17V16H7V18ZM7 14H17V12H7V14ZM7 10H17V8H7V10ZM5 22C4.45 22 3.97917 21.8042 3.5875 21.4125C3.19583 21.0208 3 20.55 3 20V4C3 3.45 3.19583 2.97917 3.5875 2.5875C3.97917 2.19583 4.45 2 5 2H19C19.55 2 20.0208 2.19583 20.4125 2.5875C20.8042 2.97917 21 3.45 21 4V20C21 20.55 20.8042 21.0208 20.4125 21.4125C20.0208 21.8042 19.55 22 19 22H5Z"></path>
                      </svg>
                      View Case Study
                    </button>
                  )}
                </div>
                <div className="flex items-center">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-slate-700 hover:bg-slate-100 transition-colors">
                    <RiCheckboxCircleLine className="w-4 h-4" />
                    <span className="text-sm">Save</span>
                  </button>
                </div>
              </div>
            </Post>
          </li>
        ),
      )}
    </ul>
  </Suspense>
);

export default Feed;

function Loading() {
  return <h2>Loading...</h2>;
}