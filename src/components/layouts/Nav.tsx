import React from 'react';

export default function Nav({ children }: { children: React.ReactNode }) {
  return (
    <nav className="border-r px-8 py-6 min-h-screen">
      <ul className="space-y-4">{children}</ul>
    </nav>
  );
}