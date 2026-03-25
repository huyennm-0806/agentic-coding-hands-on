'use client';

import React from 'react';

type ButtonVariant = 'primary' | 'ghost';

type ButtonProps = {
  variant?: ButtonVariant;
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  'aria-label'?: string;
  'aria-busy'?: boolean;
};

export default function Button({
  variant = 'primary',
  isLoading = false,
  disabled = false,
  className = '',
  children,
  onClick,
  type = 'button',
  'aria-label': ariaLabel,
  'aria-busy': ariaBusy,
}: ButtonProps): React.ReactElement {
  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      aria-label={ariaLabel}
      aria-busy={ariaBusy}
      className={`inline-flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed ${variant === 'primary' ? 'disabled:opacity-50' : ''} ${className}`}
    >
      {children}
    </button>
  );
}
