import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function SolutionsPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('solutions');

  return (
    <>
      {/* Header */}
      <Section className="pt-24 pb-12">
        <Container>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-center mb-6">
            {t('title')}
          </h1>
          <p className="text-lg text-muted text-center max-w-3xl mx-auto">
            Nền tảng của chúng tôi được thiết kế như một trợ lý ảo thông minh có thể điều khiển toàn bộ doanh nghiệp bằng AI, từ quán ăn đến salon hay cửa hàng bán lẻ.
          </p>
        </Container>
      </Section>

      {/* Restaurant / F&B */}
      <Section border>
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                {t('restaurant.title')}
              </h2>
              <ul className="space-y-3 text-lg mb-6">
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>{t('restaurant.feature1')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>{t('restaurant.feature2')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>{t('restaurant.feature3')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>Báo cáo doanh thu, giờ cao điểm, món bán chạy mỗi ngày</span>
                </li>
              </ul>
              <Card className="bg-good/10 border-good/30 mb-6">
                <p className="text-sm font-semibold text-good mb-1">📊 {t('restaurant.case')}</p>
                <p className="text-sm text-muted">
                  Sau 2 tháng dùng hệ thống, lượng khách tăng 230%, doanh thu tăng gấp 2,3 lần. Chủ quán không cần thuê người làm marketing nữa.
                </p>
              </Card>
              <Link href={`/${locale}/contact`}>
                <Button>Đặt demo cho nhà hàng</Button>
              </Link>
            </div>
            <div className="aspect-video bg-gradient-to-br from-panel to-background border border-white/10 rounded-2xl flex items-center justify-center text-6xl">
              🍜
            </div>
          </div>
        </Container>
      </Section>

      {/* Beauty / Salon */}
      <Section border>
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 aspect-video bg-gradient-to-br from-panel to-background border border-white/10 rounded-2xl flex items-center justify-center text-6xl">
              💅
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                {t('beauty.title')}
              </h2>
              <ul className="space-y-3 text-lg mb-6">
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>{t('beauty.feature1')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>{t('beauty.feature2')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>{t('beauty.feature3')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>Gợi ý dịch vụ kèm ảnh/video minh họa</span>
                </li>
              </ul>
              <Card className="bg-good/10 border-good/30 mb-6">
                <p className="text-sm font-semibold text-good mb-1">📊 {t('beauty.case')}</p>
                <p className="text-sm text-muted">
                  75% khách mới đến từ quảng cáo tự động, hệ thống giúp chủ tiệm tiết kiệm 15 giờ/tuần.
                </p>
              </Card>
              <Link href={`/${locale}/contact`}>
                <Button>Đặt demo cho salon</Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* Retail */}
      <Section border>
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                {t('retail.title')}
              </h2>
              <ul className="space-y-3 text-lg mb-6">
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>{t('retail.feature1')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>{t('retail.feature2')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>{t('retail.feature3')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>Gửi khuyến mãi, voucher cho khách quen</span>
                </li>
              </ul>
              <Card className="bg-good/10 border-good/30 mb-6">
                <p className="text-sm font-semibold text-good mb-1">📊 {t('retail.case')}</p>
                <p className="text-sm text-muted">
                  Sau 3 tháng sử dụng, lượng khách quay lại tăng 40%, chi phí quảng cáo giảm 60%.
                </p>
              </Card>
              <Link href={`/${locale}/contact`}>
                <Button>Đặt demo cho cửa hàng</Button>
              </Link>
            </div>
            <div className="aspect-video bg-gradient-to-br from-panel to-background border border-white/10 rounded-2xl flex items-center justify-center text-6xl">
              🛍️
            </div>
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section border>
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 aspect-video bg-gradient-to-br from-panel to-background border border-white/10 rounded-2xl flex items-center justify-center text-6xl">
              🧾
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                🧾 Doanh nghiệp Dịch vụ & Thương mại
              </h2>
              <ul className="space-y-3 text-lg mb-6">
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>Tự động hoá marketing, chăm sóc khách hàng</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>Trợ lý ảo AI hỗ trợ báo giá, lịch hẹn, email</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>Báo cáo hiệu quả chiến dịch mỗi ngày</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-good">✓</span>
                  <span>Tích hợp CRM và hệ thống quản lý hiện có</span>
                </li>
              </ul>
              <Card className="bg-good/10 border-good/30 mb-6">
                <p className="text-sm font-semibold text-good mb-1">📊 ExpressGo – Dịch vụ vận chuyển</p>
                <p className="text-sm text-muted">
                  AI tự động gửi email chăm sóc khách hàng và đăng bài trên Facebook – giúp doanh nghiệp tiết kiệm hơn 9.000 ZŁ mỗi tháng.
                </p>
              </Card>
              <Link href={`/${locale}/contact`}>
                <Button>Đặt demo tư vấn</Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA Final */}
      <Section>
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Sẵn sàng tự động hóa doanh nghiệp của bạn?
            </h2>
            <p className="text-lg text-muted mb-8">
              Đặt lịch demo 20 phút để xem AI có thể giúp doanh nghiệp bạn ra sao.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href={`/${locale}/contact`}>
                <Button size="lg">Đặt demo miễn phí ngay</Button>
              </Link>
              <Link href={`/${locale}/case-studies`}>
                <Button size="lg" variant="outline">Xem case studies</Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
