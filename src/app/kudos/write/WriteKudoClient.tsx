'use client';

import { useRouter } from 'next/navigation';

import WriteKudoForm from '@/features/kudos/components/WriteKudoForm';
import WriteKudoModal from '@/features/kudos/components/WriteKudoModal';

/** Client-side wrapper that renders the modal + form. Loaded with ssr: false. */
export default function WriteKudoClient(): React.ReactElement {
	const router = useRouter();

	const handleClose = (): void => {
		router.back();
	};

	return (
		<WriteKudoModal onClose={handleClose}>
			<WriteKudoForm onClose={handleClose} />
		</WriteKudoModal>
	);
}
