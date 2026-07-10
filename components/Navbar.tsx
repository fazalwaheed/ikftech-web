'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, ChevronDown, Phone } from 'lucide-react';
import MegaMenu from '@/components/MegaMenu';
import { allMenus } from '@/lib/navigation';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenu, setMobileMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const openMenu = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMenu(key);
  };

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActiveMenu(null), 200);
  };

  const isAnyMenuOpen = activeMenu !== null;

  return (
    <>
      {/* Overlay backdrop when mega menu open */}
      <div
        className={`menu-overlay ${isAnyMenuOpen ? 'active' : ''}`}
        onClick={() => setActiveMenu(null)}
      />

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-brand-line bg-white/92 backdrop-blur-md shadow-sm'
            : 'border-b border-transparent bg-white/70 backdrop-blur-sm'
        }`}
        onMouseLeave={scheduleClose}
      >
        <div className="container-x flex h-18 items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="flex h-10 w-24 items-center justify-center rounded-lg bg-brand-blue text-white text-sm font-bold font-display tracking-tight">
              IKFTECH
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            <Link
              href="/case-studies"
              className="nav-link rounded-lg px-3 py-2 text-sm font-medium text-brand-ink/80 transition hover:text-brand-blue"
            >
              Works
            </Link>
            {allMenus.map((menu) => (
              <div 
                key={menu.key} 
                onMouseEnter={() => openMenu(menu.key)}
                className="relative group"
              >
                <button
                  className={`nav-link flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                    activeMenu === menu.key
                      ? 'text-brand-blue bg-brand-blue/5'
                      : 'text-brand-ink/80 hover:text-brand-blue hover:bg-brand-mist'
                  }`}
                >
                  {menu.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${activeMenu === menu.key ? 'rotate-180 text-brand-blue' : ''}`}
                  />
                </button>
                {/* Mega menu opens directly below this item */}
                <AnimatePresence>
                  {activeMenu === menu.key && (
                    <div className="absolute left-0 top-full z-50 mt-2">
                      <MegaMenu menu={menu} onNavigate={() => setActiveMenu(null)} />
                    </div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+971507562346" className="flex items-center gap-1.5 text-sm font-medium text-brand-ink/60 hover:text-brand-blue transition">
              <Phone size={14} />
              <span>+971 50 756 2346</span>
            </a>
            <Link href="/contact" className="btn-blue text-sm">
              Let&apos;s connect <ArrowUpRight size={15} />
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-brand-line text-brand-ink"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu — full screen dark overlay */}
        <AnimatePresence>
          {open && (
            <div className="fixed inset-0 top-[72px] z-50 overflow-y-auto bg-brand-black lg:hidden">
              <div className="container-x flex flex-col gap-2 py-6">
                {/* Works link */}
                <Link
                  href="/case-studies"
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-white/80 hover:bg-white/5"
                  onClick={() => setOpen(false)}
                >
                  Works
                  <ArrowUpRight size={16} className="text-white/30" />
                </Link>

                {/* Menu sections */}
                {allMenus.map((menu) => (
                  <div key={menu.key} className="border-t border-white/8">
                    <button
                      className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-white"
                      onClick={() => setMobileMenu(mobileMenu === menu.key ? null : menu.key)}
                    >
                      {menu.label}
                      <ChevronDown
                        size={14}
                        className={`text-white/40 transition-transform ${mobileMenu === menu.key ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {mobileMenu === menu.key && (
                      <div className="mb-3 space-y-4 pl-4">
                        {menu.columns.map((col) => (
                          <div key={col.title}>
                            {menu.columns.length > 1 && (
                              <p className="mb-2 px-4 text-xs font-bold uppercase tracking-wider text-white/30">
                                {col.title}
                              </p>
                            )}
                            <ul className="space-y-1">
                              {col.items.map((item) => (
                                <li key={item.href}>
                                  <Link
                                    href={item.href}
                                    className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-white/70 hover:bg-white/5 hover:text-white"
                                    onClick={() => { setOpen(false); setMobileMenu(null); }}
                                  >
                                    {item.icon && <item.icon size={15} className="text-brand-blue" />}
                                    {item.label}
                                    {item.badge && (
                                      <span className="ml-auto rounded-full bg-brand-blue px-1.5 py-0.5 text-[9px] font-bold text-white">
                                        {item.badge}
                                      </span>
                                    )}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            <Link
                              href={menu.viewAllHref}
                              className="mt-2 block px-4 py-2 text-sm font-semibold text-brand-blue"
                              onClick={() => { setOpen(false); setMobileMenu(null); }}
                            >
                              {menu.viewAllLabel} →
                            </Link>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Mobile CTA */}
                <div className="border-t border-white/8 pt-4 mt-2">
                  <Link
                    href="/contact"
                    className="btn-blue w-full justify-center"
                    onClick={() => setOpen(false)}
                  >
                    Let&apos;s connect <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
