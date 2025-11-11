import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Container } from '../ui/Container';
import { Facebook, Linkedin, Youtube } from 'lucide-react';

export function Footer() {
  const t = useTranslations('footer');
  const locale = useLocale();

  return (
    <footer className="bg-[#0b0f22] border-t border-white/10 py-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link href={`/${locale}`} className="flex items-center gap-3 group mb-4">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center font-bold text-background">
                AI
              </div>
              <div>
                <div className="font-heading font-bold text-lg leading-none">Bottu.ai</div>
                <div className="text-xs text-muted">Zentre.ai</div>
              </div>
            </Link>
            <p className="text-sm text-muted">{t('tagline')}</p>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold mb-4">{t('solutions')}</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href={`/${locale}/solutions`} className="hover:text-ink transition-colors">F&B • Nail/Salon</Link></li>
              <li><Link href={`/${locale}/solutions`} className="hover:text-ink transition-colors">Bán lẻ • Dịch vụ</Link></li>
              <li><Link href={`/${locale}/facebook-ai`} className="hover:text-ink transition-colors">Facebook AI Ads</Link></li>
              <li><Link href={`/${locale}/case-studies`} className="hover:text-ink transition-colors">Case Studies</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">{t('resources')}</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href={`/${locale}/blog`} className="hover:text-ink transition-colors">Blog</Link></li>
              <li><Link href={`/${locale}/technology`} className="hover:text-ink transition-colors">Technology</Link></li>
              <li><Link href={`/${locale}/about`} className="hover:text-ink transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">{t('contact')}</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href={`/${locale}/contact`} className="hover:text-ink transition-colors">Contact Form</Link></li>
              <li><a href="https://t.me/bottu_ai" className="hover:text-ink transition-colors">Telegram</a></li>
              <li><a href="mailto:hello@bottu.ai" className="hover:text-ink transition-colors">Email</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4 text-xs text-muted">
            <Link href={`/${locale}/privacy`} className="hover:text-ink transition-colors">{t('privacy')}</Link>
            <span>•</span>
            <Link href={`/${locale}/terms`} className="hover:text-ink transition-colors">{t('terms')}</Link>
            <span>•</span>
            <span>{t('cookies')}</span>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://facebook.com" className="text-muted hover:text-accent transition-colors">
              <Facebook size={20} />
            </a>
            <a href="https://linkedin.com" className="text-muted hover:text-accent transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="https://youtube.com" className="text-muted hover:text-accent transition-colors">
              <Youtube size={20} />
            </a>
          </div>
        </div>

        <div className="text-center mt-8 text-xs text-muted">
          © 2025 Bottu.ai / Zentre.ai. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
