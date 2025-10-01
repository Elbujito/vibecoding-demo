import Avatar from '@rd/Avatar';
import Link from 'next/link';
import * as Label from '@radix-ui/react-label';
import * as RadioGroup from '@radix-ui/react-radio-group';
import {
	RiImage2Line,
	RiFileGifLine,
	RiBriefcaseLine,
	RiPriceTag3Line,
	RiMapPin2Line,
	RiCalendarLine,
	RiFileList3Line,
} from 'react-icons/ri';

import { cva } from 'class-variance-authority';
import { useState } from 'react';

const PostFormStyles = cva('flex flex-1 gap-x-2', {
	variants: {
		width: {
			default: 'p-4 border-b border-slate-200',
			full: '',
		},
	},
	defaultVariants: {
		width: 'default',
	},
});

function TweetForm({ width }: { width: 'default' | 'full' }) {

	const [input, setInput] = useState<string>('');
	const [tagType, setTagType] = useState<string>('service');

	return (
		<div className={PostFormStyles({ width })}>
			<Avatar
				src="https://pbs.twimg.com/profile_images/1489998205236527108/q2REh8nW_400x400.jpg"
				alt="Roy Quilor"
				initials="RQ"
			/>
			<form className="flex flex-col flex-1 gap-y-4">
				<div className="flex flex-1">
					<input
						value={input}
						onChange={(e) => setInput(e.target.value)}
						type="text"
						placeholder="Share a service or business update..."
						className="w-full px-4 py-3 text-xl border-transparent placeholder:text-slate-600 outline-0 focus:outline-none appearance-none focus:ring-0 focus:border-transparent"
					/>
				</div>
				<div className="flex justify-between items-center">
					<RadioGroup.Root
						className="flex gap-2"
						defaultValue="service"
						aria-label="Post type"
						onValueChange={setTagType}
					>
						<div className="flex items-center">
							<RadioGroup.Item
								className="sr-only"
								value="service"
								id="service"
							/>
							<Label.Root
								className={`px-3 py-1 rounded-full text-sm font-medium cursor-pointer border transition-colors 
                                    ${tagType === 'service'
										? 'bg-blue-100 border-blue-300 text-blue-800'
										: 'bg-white border-gray-300 hover:bg-blue-50'}`}
								htmlFor="service"
							>
								Service
							</Label.Root>
						</div>
						<div className="flex items-center">
							<RadioGroup.Item
								className="sr-only"
								value="proposal"
								id="proposal"
							/>
							<Label.Root
								className={`px-3 py-1 rounded-full text-sm font-medium cursor-pointer border transition-colors
                                    ${tagType === 'proposal'
										? 'bg-green-100 border-green-300 text-green-800'
										: 'bg-white border-gray-300 hover:bg-green-50'}`}
								htmlFor="proposal"
							>
								Proposal
							</Label.Root>
						</div>
						<div className="flex items-center">
							<RadioGroup.Item
								className="sr-only"
								value="opportunity"
								id="opportunity"
							/>
							<Label.Root
								className={`px-3 py-1 rounded-full text-sm font-medium cursor-pointer border transition-colors
                                    ${tagType === 'opportunity'
										? 'bg-purple-100 border-purple-300 text-purple-800'
										: 'bg-white border-gray-300 hover:bg-purple-50'}`}
								htmlFor="opportunity"
							>
								Opportunity
							</Label.Root>
						</div>
					</RadioGroup.Root>
					<div className="flex items-center gap-x-4 px-4">
						<Link href="/">
							<RiImage2Line className="w-5 h-5" />
							<span className="sr-only">Image</span>
						</Link>
						<Link href="/">
							<RiFileList3Line className="w-5 h-5" />
							<span className="sr-only">Document</span>
						</Link>
						<Link href="/">
							<RiPriceTag3Line className="w-5 h-5" />
							<span className="sr-only">Pricing</span>
						</Link>
						<Link href="/">
							<RiCalendarLine className="w-5 h-5" />
							<span className="sr-only">Schedule</span>
						</Link>
						<Link href="/">
							<RiMapPin2Line className="w-5 h-5" />
							<span className="sr-only">Location</span>
						</Link>
					</div>
					<div>
						<button
							disabled={!input}
							className="inline-flex items-center font-bold rounded-full border px-4 py-2 text-sm bg-slate-900 text-white border-transparent disabled:opacity-50 transition-opacity duration-200"
						>
							Publish
						</button>
					</div>
				</div>
			</form >
		</div >
	);
}

export default TweetForm;