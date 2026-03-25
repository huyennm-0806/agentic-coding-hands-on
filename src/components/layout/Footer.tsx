'use client';

import React from 'react';

import { useI18n } from '@/libs/i18n';

export default function Footer(): React.ReactElement {
  const { t } = useI18n();

  return (
    <footer className="flex justify-center items-center px-4 sm:px-8 lg:px-22.5 py-10 border-t border-[#2E3940]">
      <p className="font-[family-name:var(--font-montserrat-alt)] font-bold text-xs sm:text-sm lg:text-base leading-6 text-white">
        {t('footer.copyright')}
      </p>
    </footer>
  );
}
