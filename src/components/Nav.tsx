import { ReactNode } from 'react';
import DialogDemo from '@rd/Dialog';
import PopoverDemo from '@rd/PopoverDemo';
import NavItem from '@ui/NavItem';
import AccountNavItem from '@ui/AccountNavItem';

import { SiLighthouse } from 'react-icons/si';
import {
	RiCompassDiscoverLine,
	RiFileList3Line,
	RiScales3Line,
	RiCalculatorLine,
	RiVerifiedBadgeLine,
	RiNotification3Line,
	RiUserLine
} from 'react-icons/ri';

interface NavLinkItem {
	href: string;
	text: string;
	icon?: ReactNode;
}

const items: NavLinkItem[] = [
	{
		href: '/explore',
		text: 'Explore',
		icon: <RiCompassDiscoverLine className="w-6 h-6" />,
	},
	{
		href: '/followup',
		text: 'FollowUp',
		icon: <RiFileList3Line className="w-6 h-6" />,
	},
	{
		href: '/compare',
		text: 'Compare',
		icon: <RiScales3Line className="w-6 h-6" />,
	},
	{
		href: '/estimate',
		text: 'Estimate',
		icon: <RiCalculatorLine className="w-6 h-6" />,
	},
	{
		href: '/verify',
		text: 'Verify',
		icon: <RiVerifiedBadgeLine className="w-6 h-6" />,
	},
	{
		href: '/notifications',
		text: 'Notifications',
		icon: <RiNotification3Line className="w-6 h-6" />,
	},
	{
		href: '/profile',
		text: 'Profile',
		icon: <RiUserLine className="w-6 h-6" />,
	},
];

const Nav = () => (
	<header className="hidden sm:flex w-24 xl:col-span-2">
		<div className="flex flex-1 xl:w-60 flex-col fixed h-full">
			<div className="flex flex-col flex-1">
				<NavItem href="/" width="inline" size="default">
					<div className="flex items-center gap-x-2 justify-center">
						<SiLighthouse className="w-6 h-6" />
						<strong>Flare</strong>
					</div>
				</NavItem>
				{items.map(({ href, text, icon }, i) => (
					<div
						key={`header-${i}`}
						className="rounded-lg focus:outline-none overflow-hidden"
					>
						<NavItem href={href} width="inline" size="default">
							{icon}
							<div className="hidden xl:inline-flex flex-none text-lg font-medium">
								{text}
							</div>
						</NavItem>
					</div>
				))}
				<PopoverDemo />
				<DialogDemo />
			</div>
			<div>
				<AccountNavItem />
			</div>
		</div>
	</header>
);

export default Nav;