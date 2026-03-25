'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { createClient } from '@/libs/supabase/client';
import { useI18n } from '@/libs/i18n';
import Button from '@/components/ui/Button';
import type { AuthError } from '@/features/auth/types';

type LoginButtonProps = {
  errorParam: AuthError;
};

export default function LoginButton({ errorParam }: LoginButtonProps): React.ReactElement {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { t } = useI18n();

  useEffect(() => {
    if (errorParam) {
      toast.error(t('auth.loginFailed'));
      router.replace('/login');
    }
  }, [errorParam, t, router]);

  const handleLogin = async (): Promise<void> => {
    setIsLoading(true);
    const supabase = createClient();
    const redirectTo = `${window.location.origin}/auth/callback`;

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo },
    });

    if (error) {
      toast.error(t('auth.loginFailed'));
      setIsLoading(false);
    }
    // On success, browser redirects to Google — isLoading stays true
  };

  return (
    <Button
      onClick={handleLogin}
      isLoading={isLoading}
      aria-label={t('auth.signInAriaLabel')}
      aria-busy={isLoading}
      className={[
        'gap-2 px-6 py-4 rounded-lg',
        'bg-[#FFEA9E] hover:shadow-lg hover:-translate-y-0.5',
        'focus-visible:ring-[#FFEA9E]',
        'font-[family-name:var(--font-montserrat)] font-bold text-[22px] leading-7 text-[#00101A]',
        'w-full sm:w-76.25 h-15',
      ].join(' ')}
    >
      <span>{t('auth.loginWithGoogle')}</span>
      {isLoading ? (
        <span
          className="w-5 h-5 border-2 border-[#00101A] border-t-transparent rounded-full animate-spin"
          role="status"
        />
      ) : (
        <Image
          src="/assets/login/icons/google-icon.svg"
          alt=""
          width={24}
          height={24}
          aria-hidden="true"
        />
      )}
    </Button>
  );
}
