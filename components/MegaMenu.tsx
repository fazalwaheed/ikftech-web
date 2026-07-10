'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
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

  // Get all items from all columns for hovering
  const allItems = menu.columns.flatMap(col => col.items);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="absolute left-1/2 top-full z-50 mt-2 w-[1400px] -translate-x-1/2"
    >
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-brand-black shadow-2xl">
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-white/8 px-6 py-3">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/40">
            <Sparkles size={12} className="text-brand-blue" />
            {menu.eyebrow}
          </span>
          <Link
            href={menu.viewAllHref}
            onClick={onNavigate}
            className="flex items-center gap-1 text-xs font-semibold text-brand-blue hover:text-brand-blue/80 transition"
          >
            {menu.viewAllLabel} <ArrowRight size={12} />
          </Link>
        </div>

        <div className="flex">
          {/* Optional left sidebar */}
          {hasSidebar && (
            <div className="hidden w-60 shrink-0 border-r border-white/8 bg-white/[0.02] p-6 lg:block">
              <h4 className="text-sm font-bold text-white">{menu.sidebar!.title}</h4>
              <p className="mt-1.5 text-xs text-white/40 leading-relaxed">{menu.sidebar!.description}</p>
              <ul className="mt-5 space-y-2.5">
                {menu.sidebar!.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-xs text-white/50">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-brand-blue" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Items grid */}
          <div
            className={`grid flex-1 gap-x-6 gap-y-4 p-5 ${
              menu.columns.length > 1 ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {menu.columns.map((col) => (
              <div key={col.title}>
                {menu.columns.length > 1 && (
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-white/30">
                    {col.title}
                  </p>
                )}
                <ul className="space-y-0.5">
                  {col.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={onNavigate}
                          onMouseEnter={() => setHovered(item)}
                          onMouseLeave={() => setHovered(null)}
                          className="group flex items-start gap-2.5 rounded-lg p-2 transition hover:bg-white/5"
                        >
                          {Icon && (
                            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/5 text-white/50 transition group-hover:bg-brand-blue/20 group-hover:text-brand-blue">
                              <Icon size={14} />
                            </span>
                          )}
                          <span>
                            <span className="flex items-center gap-1.5 text-sm font-medium text-white/80 transition group-hover:text-white">
                              {item.label}
                              {item.badge && (
                                <span className="rounded-full bg-brand-blue px-1.5 py-0.5 text-[9px] font-bold text-white">
                                  {item.badge}
                                </span>
                              )}
                            </span>
                            {item.description && (
                              <span className="mt-0.5 block text-xs text-white/35 leading-snug">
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

          {/* Right detailed panel — shown for all menus on larger screens */}
          <div className="hidden w-72 shrink-0 border-l border-white/8 bg-gradient-to-br from-brand-blue/5 via-transparent to-transparent p-6 lg:flex lg:flex-col">
            <AnimatePresence mode="wait">
              {hovered ? (
                <motion.div
                  key={hovered.href}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-4"
                >
                  {/* Icon and label */}
                  {hovered.icon && (
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue/20 text-brand-blue">
                        <hovered.icon size={20} />
                      </span>
                      <div className="flex-1">
                        <h3 className="text-sm font-bold text-white flex items-center gap-2">
                          {hovered.label}
                          {hovered.badge && (
                            <span className="rounded-full bg-brand-blue px-2 py-0.5 text-[9px] font-bold text-white">
                              {hovered.badge}
                            </span>
                          )}
                        </h3>
                        {hovered.description && (
                          <p className="mt-1 text-xs text-white/50 leading-relaxed">
                            {hovered.description}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Related items if any */}
                  {hovered.children && hovered.children.length > 0 && (
                    <div className="space-y-2 pt-4 border-t border-white/5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                        Related
                      </p>
                      <ul className="space-y-1.5">
                        {hovered.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={onNavigate}
                              className="flex items-center gap-2 text-xs text-white/60 hover:text-white transition"
                            >
                              <span className="h-1 w-1 rounded-full bg-brand-blue/50" />
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* CTA */}
                  <div className="pt-3 border-t border-white/5">
                    <Link
                      href={hovered.href}
                      onClick={onNavigate}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:text-brand-blue/80 transition"
                    >
                      Explore <ArrowUpRight size={12} />
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center gap-2 py-8 text-center"
                >
                  <Sparkles size={24} className="text-white/10" />
                  <p className="text-xs text-white/30">Hover over items to explore details</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
