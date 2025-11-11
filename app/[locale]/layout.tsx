import type { Metadata } from 'next';
import { Inter, Raleway } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';
import '../globals.css';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
});

const raleway = Raleway({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-raleway',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Bottu.ai | AI & Automation for Businesses',
  description: 'AI & TỰ ĐỘNG HÓA DÀNH CHO DOANH NGHIỆP – CÓ HIỆU QUẢ MỚI NHẬN TIỀN. Giúp doanh nghiệp nhỏ vận hành, quảng cáo và chăm sóc khách hàng bằng AI.',
  keywords: 'AI, automation, marketing, Facebook ads, business automation, chatbot, Telegram bot',
  authors: [{ name: 'Bottu.ai Team' }],
  openGraph: {
    title: 'Bottu.ai | AI & Automation for Businesses',
    description: 'Giúp doanh nghiệp nhỏ vận hành, quảng cáo và chăm sóc khách hàng bằng AI – đơn giản như nhắn tin Telegram.',
    type: 'website',
    locale: 'vi_VN',
    siteName: 'Bottu.ai',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bottu.ai | AI & Automation',
    description: 'AI marketing & automation platform for SMEs',
  },
};

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${raleway.variable}`}>
      <body>
        <GoogleAnalytics />
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
