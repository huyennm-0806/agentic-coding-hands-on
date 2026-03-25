'use client';

import { I18nProvider } from '@/libs/i18n';

export default function Providers({ children }: { children: React.ReactNode }): React.ReactElement {
	return <I18nProvider>{children}</I18nProvider>;
}
