import Image from 'next/image';
import React from 'react';

export type IconName =
	| 'ArrowUpRight'
	| 'Bell'
	| 'UserAvatar'
	| 'ChevronDown'
	| 'Hamburger'
	| 'Close'
	| 'WidgetPen'
	| 'WidgetSAA'
	| 'LogoSAA'
	| 'FlagVN'
	| 'KudosLogo'
	| 'Target'
	| 'Diamond'
	| 'License'
	| 'DropdownArrow'
	| 'Bold'
	| 'Italic'
	| 'Strikethrough'
	| 'NumberList'
	| 'LinkIcon'
	| 'Quote'
	| 'Plus'
	| 'Send'
	| 'DeleteCircle'
	| 'Checkmark'
	| 'ChevronRight';

type IconProps = {
	name: IconName;
	size?: number;
	alt?: string;
	className?: string;
};

const ICON_MAP: Record<IconName, { src: string; defaultSize: number }> = {
	ArrowUpRight: { src: '/assets/homepage/icons/arrow-up-right.svg', defaultSize: 24 },
	Bell: { src: '/assets/homepage/icons/bell.svg', defaultSize: 24 },
	UserAvatar: { src: '/assets/homepage/icons/user-avatar.svg', defaultSize: 40 },
	ChevronDown: { src: '/assets/homepage/icons/chevron-down.svg', defaultSize: 16 },
	Hamburger: { src: '/assets/login/icons/chevron-down.svg', defaultSize: 24 },
	Close: { src: '/assets/homepage/icons/close.svg', defaultSize: 24 },
	WidgetPen: { src: '/assets/homepage/icons/widget-pen.svg', defaultSize: 24 },
	WidgetSAA: { src: '/assets/homepage/icons/widget-saa.svg', defaultSize: 24 },
	LogoSAA: { src: '/assets/homepage/logos/saa-logo-header.png', defaultSize: 52 },
	FlagVN: { src: '/assets/login/icons/flag-vn.svg', defaultSize: 24 },
	KudosLogo: { src: '/assets/homepage/icons/kudos-logo.svg', defaultSize: 40 },
	Target: { src: '/assets/homepage/icons/target.svg', defaultSize: 24 },
	Diamond: { src: '/assets/homepage/icons/diamond.svg', defaultSize: 24 },
	License: { src: '/assets/homepage/icons/license.svg', defaultSize: 24 },
	DropdownArrow: { src: '/assets/kudos/icons/dropdown-arrow.svg', defaultSize: 24 },
	Bold: { src: '/assets/kudos/icons/bold.svg', defaultSize: 24 },
	Italic: { src: '/assets/kudos/icons/italic.svg', defaultSize: 24 },
	Strikethrough: { src: '/assets/kudos/icons/strikethrough.svg', defaultSize: 24 },
	NumberList: { src: '/assets/kudos/icons/number-list.svg', defaultSize: 24 },
	LinkIcon: { src: '/assets/kudos/icons/link.svg', defaultSize: 24 },
	Quote: { src: '/assets/kudos/icons/quote.svg', defaultSize: 24 },
	Plus: { src: '/assets/kudos/icons/plus.svg', defaultSize: 24 },
	Send: { src: '/assets/kudos/icons/send.svg', defaultSize: 24 },
	DeleteCircle: { src: '/assets/kudos/icons/delete-circle.svg', defaultSize: 16 },
	Checkmark: { src: '/assets/kudos/icons/checkmark.svg', defaultSize: 24 },
	ChevronRight: { src: '/assets/icons/chevron-right.svg', defaultSize: 24 },
};

/**
 * Shared icon component — renders all project icons uniformly via next/image.
 * All icon-only usages must provide a descriptive `alt` for accessibility.
 */
export default function Icon({
	name,
	size,
	alt = '',
	className = '',
}: IconProps): React.ReactElement {
	const { src, defaultSize } = ICON_MAP[name];
	const resolvedSize = size ?? defaultSize;

	return (
		<Image
			src={src}
			alt={alt}
			width={resolvedSize}
			height={resolvedSize}
			className={className}
			unoptimized={src.endsWith('.svg')}
		/>
	);
}
