'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import type { Language } from '@/features/auth/types';
import { useI18n } from '@/libs/i18n';

type LanguageSelectorProps = {
  selectedLang: Language;
  onLangChange: (lang: Language) => void;
};

const OPTIONS: { value: Language; label: string; flag: string }[] = [
  { value: 'VN', label: 'VN', flag: '/assets/login/icons/flag-vn.svg' },
  { value: 'EN', label: 'EN', flag: '/assets/login/icons/flag-en.svg' },
];

export default function LanguageSelector({
  selectedLang,
  onLangChange,
}: LanguageSelectorProps): React.ReactElement {
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseDown = (event: MouseEvent): void => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent): void => {
    if (event.key === 'Escape') {
      setIsOpen(false);
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setIsOpen(true);
      const idx = OPTIONS.findIndex((o) => o.value === selectedLang);
      const next = OPTIONS[(idx + 1) % OPTIONS.length];
      onLangChange(next.value);
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setIsOpen(true);
      const idx = OPTIONS.findIndex((o) => o.value === selectedLang);
      const prev = OPTIONS[(idx - 1 + OPTIONS.length) % OPTIONS.length];
      onLangChange(prev.value);
    }
  };

  const currentOption = OPTIONS.find((o) => o.value === selectedLang) ?? OPTIONS[0];

  return (
    <div ref={containerRef} className="relative">
      {/* Trigger button — shows current language with flag + chevron */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        aria-label={t('auth.selectLanguage')}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          padding: 16,
          minWidth: 108,
          height: 56,
          borderRadius: 4,
          fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
          fontWeight: 700,
          fontSize: 16,
          lineHeight: '24px',
          letterSpacing: '0.15px',
          color: '#FFFFFF',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
        }}
        className="hover:bg-white/10 active:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 transition-colors"
      >
        <Image
          src={currentOption.flag}
          alt={currentOption.label}
          width={24}
          height={24}
          className="shrink-0"
        />
        <span>{currentOption.label}</span>
        {/* Chevron */}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        >
          <path d="M7 10L12 15L17 10H7Z" fill="white" />
        </svg>
      </button>

      {/* Dropdown panel */}
      {isOpen && (
        <ul
          role="listbox"
          aria-label="Language options"
          style={{
            position: 'absolute',
            right: 0,
            top: '100%',
            marginTop: 4,
            display: 'flex',
            flexDirection: 'column',
            padding: 6,
            background: '#00070C',
            border: '1px solid #998C5F',
            borderRadius: 8,
            zIndex: 50,
            listStyle: 'none',
            margin: 0,
            marginBlockStart: 4,
          }}
        >
          {OPTIONS.map((option) => (
            <li
              key={option.value}
              role="option"
              aria-selected={option.value === selectedLang}
              onClick={() => {
                onLangChange(option.value);
                setIsOpen(false);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                padding: 16,
                height: 56,
                borderRadius: option.value === selectedLang ? 2 : 4,
                background: option.value === selectedLang ? 'rgba(255, 234, 158, 0.2)' : 'transparent',
                fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
                fontWeight: 700,
                fontSize: 16,
                lineHeight: '24px',
                letterSpacing: '0.15px',
                color: '#FFFFFF',
                cursor: 'pointer',
              }}
              className="hover:bg-white/10 transition-colors"
            >
              <Image src={option.flag} alt={option.label} width={24} height={24} />
              <span>{option.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
