'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { MegaMenuConfig, MenuItem } from '@/lib/navigation';

export default function MegaMenu({
  menu,
  onNavigate,
}: {
  menu: MegaMenuConfig;
  onNavigate: () => void;
}) {
  const [hovered, setHovered] = useState<MenuItem | null>(null);
  const hasSidebar = !!menu.sidebar;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="absolute left-1/2 top-full z-40 mt-3 w-[min(96vw,1100px)] -translate-x-1/2"
    >
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-brand-black shadow-2xl">
        {/* header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/50">
            <Sparkles size={13} className="text-brand-blue" />
            {menu.eyebrow}
          </span>
          <Link
            href={menu.viewAllHref}
            onClick={onNavigate}
            className="flex items-center gap-1 text-sm font-medium text-white/70 transition hover:text-brand-blue"
          >
            {menu.viewAllLabel} <ArrowRight size={14} />
          </Link>
        </div>

        <div className="flex">
          {/* optional left sidebar */}
          {hasSidebar && (
            <div className="hidden w-64 shrink-0 border-r border-white/10 bg-white/[0.03] p-6 lg:block">
              <h4 className="text-base font-semibold text-white">
                {menu.sidebar!.title}
              </h4>
              <p className="mt-2 text-sm text-white/50">
                {menu.sidebar!.description}
              </p>
              <ul className="mt-6 space-y-3">
                {menu.sidebar!.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-white/60">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-blue" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* middle: item grid */}
          <div className="grid flex-1 grid-cols-1 gap-x-8 gap-y-6 p-6 sm:grid-cols-2">
            {menu.columns.map((col) => (
              <div key={col.title}>
                {menu.columns.length > 1 && (
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">
                    {col.title}
                  </p>
                )}
                <ul className="space-y-1">
                  {col.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={onNavigate}
                          onMouseEnter={() => setHovered(item)}
                          className="group flex items-start gap-3 rounded-lg p-2.5 transition hover:bg-white/5"
                        >
                          {Icon && (
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-white/70 transition group-hover:bg-brand-blue/20 group-hover:text-brand-blue">
                              <Icon size={16} />
                            </span>
                          )}
                          <span>
                            <span className="flex items-center gap-2 text-sm font-medium text-white transition group-hover:text-brand-blue">
                              {item.label}
                              {item.badge && (
                                <span className="rounded-full bg-brand-blue px-1.5 py-0.5 text-[10px] font-bold text-white">
                                  {item.badge}
                                </span>
                              )}
                            </span>
                            {item.description && (
                              <span className="mt-0.5 block text-xs text-white/45">
                                {item.description}
                              </span>
                            )}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* right: hover preview panel */}
          <div className="hidden w-72 shrink-0 border-l border-white/10 bg-gradient-to-br from-brand-blue/10 via-transparent to-transparent p-6 xl:flex xl:items-center xl:justify-center">
            <AnimatePresence mode="wait">
              {hovered ? (
                <motion.div
                  key={hovered.href}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="text-center"
                >
                  {hovered.icon && (
                    <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-blue/15 text-brand-blue">
                      <hovered.icon size={26} />
                    </span>
                  )}
                  <p className="text-base font-semibold text-white">
                    {hovered.label}
                  </p>
                  <p className="mt-2 text-sm text-white/50">
                    {hovered.description}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-3 text-center"
                >
                  <Sparkles size={22} className="text-white/20" />
                  <p className="text-sm text-white/30">Hover to explore</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
