import React from 'react';

type HeaderProps = {
  children: React.ReactNode;
};

export default function Header({ children }: HeaderProps): React.ReactElement {
  return (
    <header className="fixed top-0 w-full z-10 flex items-center h-20 px-4 sm:px-8 lg:px-36 bg-[rgba(11,15,18,0.8)]">
      {children}
    </header>
  );
}
