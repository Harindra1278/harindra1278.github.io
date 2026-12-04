'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Personal Info', href: '#personal-information' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Connect', href: '#connect' },
];

const LOGO_SRC =
  '/assets/images/GH%20aerospace%20technology%20monogram%20logo.svg';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Scroll detection and active navigation.
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      let currentSection = '';

      navLinks.forEach((link) => {
        const section = document.getElementById(
          link.href.substring(1)
        );

        if (section && section.getBoundingClientRect().top <= 140) {
          currentSection = link.href.substring(1);
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Mobile menu scroll lock and Escape handling.
  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = 'hidden';

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  // Close mobile menu.
  const closeMenu = (href?: string) => {
    if (href) {
      setActiveSection(href.substring(1));
    }

    setOpen(false);
  };

  return (
    <>
      {/* Main Header */}
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/[0.07] bg-[#0B1419]/90 py-3 shadow-lg shadow-black/10 backdrop-blur-xl'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Brand Logo */}
          <Link
            href="/"
            aria-label="Harindra Home"
            className="group flex items-center gap-2.5"
          >
            <AppLogo
              src={LOGO_SRC}
              size={65}
              className="shrink-0 transition-transform duration-300 group-hover:scale-105"
            />

            <div className="flex flex-col">
              <span className="text-2xl font-extrabold tracking-[0.08em] text-foreground transition-colors duration-300 group-hover:text-primary">
                HARINDRA
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary Navigation"
          >
            {navLinks.map((link) => {
              const isActive =
                activeSection === link.href.substring(1);

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() =>
                    setActiveSection(link.href.substring(1))
                  }
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-lg px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-white/[0.04] hover:text-foreground'
                  }`}
                >
                  {link.label}

                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-primary" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Contact Button */}
          <div className="hidden items-center lg:flex">
            <a
              href="#connect"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-5 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-primary/40"
            >
              Let's Connect

              <span
                aria-hidden="true"
                className="text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                ↗
              </span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-secondary/50 text-foreground transition-colors hover:border-primary/40 hover:text-primary lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={open}
          >
            <Icon name="Bars3Icon" size={23} />
          </button>
        </div>
      </header>

      {/* Full Screen Mobile Menu */}
      {open && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-[#0B1419]/[0.98] backdrop-blur-2xl lg:hidden">

          {/* Mobile Header */}
          <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-5">

            <Link
              href="/"
              onClick={() => closeMenu()}
              className="flex items-center gap-2.5"
            >
              <AppLogo
                src={LOGO_SRC}
                size={42}
              />

              <span className="text-lg font-extrabold tracking-[0.08em] text-white">
                HARINDRA
              </span>
            </Link>

            {/* Close Button */}
            <button
              type="button"
              onClick={() => closeMenu()}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.08] text-white transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Icon name="XMarkIcon" size={23} />
            </button>
          </div>

          {/* Mobile Navigation Links */}
          <nav className="flex-1 space-y-2 overflow-y-auto px-6 py-10">

            {navLinks.map((link, index) => {
              const isActive =
                activeSection === link.href.substring(1);

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => closeMenu(link.href)}
                  className={`flex items-center justify-between rounded-xl border px-5 py-4 text-lg font-semibold transition-all duration-300 ${
                    isActive
                      ? 'border-primary/20 bg-primary/10 text-primary'
                      : 'border-transparent text-white/75 hover:border-white/[0.06] hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>

                  <span className="font-mono text-xs text-white/30">
                    0{index + 1}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Mobile Contact Section */}
          <div className="border-t border-white/[0.07] p-6">

            <a
              href="#connect"
              onClick={() => closeMenu('#connect')}
              className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-primary/90"
            >
              Let's Connect
              <span aria-hidden="true">↗</span>
            </a>

            <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
              Software · UAV · Systems
            </p>
          </div>
        </div>
      )}
    </>
  );
}