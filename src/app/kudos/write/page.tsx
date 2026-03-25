import type { Metadata } from 'next';

import WriteKudoClient from './WriteKudoClient';

export const metadata: Metadata = {
	title: 'Viết Kudos | SAA 2025',
	description: 'Gửi lời cám ơn và ghi nhận đến đồng đội',
};

export default function WriteKudoPage(): React.ReactElement {
	return <WriteKudoClient />;
}
