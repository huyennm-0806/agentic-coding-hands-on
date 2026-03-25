import type { KudosPromo } from '@/features/homepage/types';

const MOCK_KUDOS_PROMO: KudosPromo = {
	caption: 'Phong trào ghi nhận',
	title: 'Sun* Kudos',
	description:
		'Sun* Kudos là phong trào ghi nhận và tôn vinh những đóng góp của Sunners với nhau. Từ tháng 11/2025, mọi Sunner đều có thể gửi lời khen ngợi và tri ân đến đồng nghiệp một cách dễ dàng và ý nghĩa.',
	backgroundImageUrl: '/assets/homepage/images/kudos-bg.jpg',
	ctaLink: '/kudos',
};

/** Returns the Sun* Kudos promotional section content. */
export function fetchKudosPromo(): KudosPromo {
	return MOCK_KUDOS_PROMO;
}
