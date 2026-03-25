import type { Metadata } from 'next';
import React from 'react';

import Footer from '@/components/layout/Footer';
import KeyVisualBackground from '@/components/layout/KeyVisualBackground';
import LoginPageContent from '@/features/auth/components/LoginPageContent';
import type { AuthError } from '@/features/auth/types';

export const metadata: Metadata = {
  title: 'Đăng nhập | Sun Annual Awards 2025',
  description: 'Đăng nhập vào SAA 2025 để khám phá hành trình ROOT FURTHER.',
};

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps): Promise<React.ReactElement> {
  const { error } = await searchParams;
  const errorParam = (error === 'auth_failed' ? 'auth_failed' : null) as AuthError;

  return (
    <div className="relative z-0 min-h-screen bg-[#00101A] flex flex-col overflow-hidden">
      {/* Decorative background gradients */}
      <KeyVisualBackground />

      {/* Interactive content: header + hero (Client Component manages language state) */}
      <LoginPageContent errorParam={errorParam} />

      {/* Static footer */}
      <Footer />
    </div>
  );
}
