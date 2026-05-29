'use client';

import Link from 'next/link';

const links = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/analytics', label: 'Analytics' },
  { href: '/automations', label: 'Automatizaciones' },
  { href: '/reservations', label: 'Reservas' },
  { href: '/payments', label: 'Pagos' },
  { href: '/knowledge', label: 'Knowledge Base' },
  { href: '/chat', label: 'Chat' },
];

export function NavBar() {
  return (
    <nav className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/95 px-6 py-4 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="text-white">
          <span className="font-semibold">Chatt SaaS</span>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-900 hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
