import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const links = [
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#09090B]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <span className="text-white font-bold text-xl tracking-tight">TaskFlow</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#pricing"
              className="btn-white text-sm px-6 py-2.5"
            >
              Get Started
            </a>
          </div>

          <button
            className="md:hidden p-2 text-white hover:bg-white/5 rounded-lg transition-colors"
            aria-label="Open menu"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
