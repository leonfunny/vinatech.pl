'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { Menu, X } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();

  const navigation = [
    { name: t('home'), href: `/${locale}` },
    { name: t('solutions'), href: `/${locale}/solutions` },
    { name: t('facebookAi'), href: `/${locale}/facebook-ai` },
    { name: t('caseStudies'), href: `/${locale}/case-studies` },
    { name: t('technology'), href: `/${locale}/technology` },
    { name: t('about'), href: `/${locale}/about` },
    { name: t('blog'), href: `/${locale}/blog` },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/70 backdrop-blur-md border-b border-white/10">
      <Container>
        <nav className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center font-bold text-background group-hover:scale-110 transition-transform">
              AI
            </div>
            <div>
              <div className="font-heading font-bold text-lg leading-none">Bottu.ai</div>
              <div className="text-xs text-muted">Zentre.ai</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted hover:text-ink transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher />
            <Link href={`/${locale}/contact`}>
              <Button size="sm">{t('getDemo')}</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-ink"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 space-y-4 border-t border-white/10">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-2 text-muted hover:text-ink transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 space-y-4">
              <LanguageSwitcher />
              <Link href={`/${locale}/contact`}>
                <Button className="w-full">{t('getDemo')}</Button>
              </Link>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
