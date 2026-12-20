import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <main className="mx-auto w-full max-w-[1200px] px-4 py-6 lg:px-6 lg:py-8">
        {children}
      </main>
    </div>
  );
}
