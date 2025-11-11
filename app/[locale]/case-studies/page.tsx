import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function CaseStudiesPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('caseStudies');

  const cases = [
    {
      icon: '👑',
      title: 'RoyalFashion',
      subtitle: '15 quốc gia • Top 100 Ba Lan',
      industry: 'E-commerce / Fashion',
      challenge: 'Quản lý marketing cho 15 quốc gia với ngân sách 10M EUR/năm',
      solution: 'Hệ thống AI marketing đa ngôn ngữ tự động tạo & tối ưu quảng cáo',
      results: [
        { label: 'Doanh thu', value: '+260%', good: true },
        { label: 'Chi phí ads', value: '-42%', good: true },
        { label: 'Video/tháng', value: '10,000+', good: true },
        { label: 'Quốc gia', value: '15', good: false },
      ],
      quote: 'AI giúp chúng tôi vận hành marketing 15 quốc gia mà không cần tăng nhân sự. Hệ thống tự tạo hàng nghìn video và tối ưu ngân sách mỗi ngày.',
      author: 'CEO, RoyalFashion',
    },
    {
      icon: '🍜',
      title: 'VietTaste',
      subtitle: 'Krakow, Poland',
      industry: 'Restaurant / Vietnamese Cuisine',
      challenge: 'Quán mới, ít khách biết đến, không có budget marketing lớn',
      solution: 'AI tự động đăng video món ăn hàng ngày trên Facebook, Instagram, TikTok',
      results: [
        { label: 'Khách hàng', value: '+230%', good: true },
        { label: 'Review online', value: 'x4', good: true },
        { label: 'Chi phí marketing', value: '900 ZŁ/tháng', good: false },
        { label: 'Thời gian', value: '2 tháng', good: false },
      ],
      quote: 'Tôi không biết gì về marketing. Chỉ cần gửi ảnh món ăn qua Telegram, AI lo hết. Giờ quán đông khách mỗi ngày!',
      author: 'Anh Tuấn, Chủ quán',
    },
    {
      icon: '💅',
      title: 'NailStudio Ania',
      subtitle: 'Warsaw, Poland',
      industry: 'Beauty / Nail Salon',
      challenge: 'Khách đặt lịch qua nhiều kênh, khó quản lý, mất nhiều thời gian trả lời tin nhắn',
      solution: 'AI tự động đặt lịch 24/7, trả lời khách, tạo video/story dịch vụ',
      results: [
        { label: 'Booking', value: 'x3', good: true },
        { label: 'Chi phí ads', value: '-50%', good: true },
        { label: 'Khách mới qua AI', value: '70%', good: true },
        { label: 'Tiết kiệm', value: '15h/tuần', good: true },
      ],
      quote: 'Hệ thống giúp tôi tiết kiệm 15 giờ mỗi tuần. Tôi có thể tập trung vào chăm sóc khách thay vì ngồi trả lời tin nhắn.',
      author: 'Ania, Chủ salon',
    },
    {
      icon: '🛍️',
      title: 'Mini Market 24',
      subtitle: 'Poznań, Poland',
      industry: 'Retail / Convenience Store',
      challenge: 'Cạnh tranh với chuỗi lớn, cần tăng khách quay lại',
      solution: 'AI gửi khuyến mãi cá nhân hoá, quảng cáo sản phẩm theo giờ cao điểm',
      results: [
        { label: 'Khách quay lại', value: '+40%', good: true },
        { label: 'Chi phí ads', value: '-60%', good: true },
        { label: 'Doanh thu', value: '+85%', good: true },
        { label: 'ROI', value: '450%', good: true },
      ],
      quote: 'AI biết đúng thời điểm nào nên gửi khuyến mãi cho khách nào. Hiệu quả hơn cả nhân viên marketing chuyên nghiệp.',
      author: 'Pan Marek, Chủ cửa hàng',
    },
    {
      icon: '🚚',
      title: 'ExpressGo',
      subtitle: 'Gdańsk, Poland',
      industry: 'Logistics / Delivery Service',
      challenge: 'Mất nhiều thời gian gửi email, trả lời khách hàng về đơn hàng',
      solution: 'AI tự động gửi email chăm sóc, update tracking, trả lời FAQ',
      results: [
        { label: 'Tiết kiệm', value: '9,000 ZŁ/tháng', good: true },
        { label: 'Tốc độ phản hồi', value: 'x3', good: true },
        { label: 'Email tự động', value: '100%', good: true },
        { label: 'Satisfaction', value: '95%', good: true },
      ],
      quote: 'Khách hàng nhận email tự động ngay lập tức. Chúng tôi không cần thuê thêm customer service nữa.',
      author: 'Tomasz, Giám đốc',
    },
    {
      icon: '💇',
      title: 'GlamHair Salon',
      subtitle: 'Wrocław, Poland',
      industry: 'Beauty / Hair Salon',
      challenge: 'Khách hay quên lịch hẹn, tỉ lệ no-show cao',
      solution: 'AI tự động nhắc lịch, gợi ý dịch vụ, gửi voucher sinh nhật',
      results: [
        { label: 'No-show rate', value: '-75%', good: true },
        { label: 'Đặt lịch qua Telegram', value: '70%', good: true },
        { label: 'Revenue/khách', value: '+35%', good: true },
        { label: 'Khách quay lại', value: '+60%', good: true },
      ],
      quote: 'AI nhắc lịch tự động và gợi ý dịch vụ phù hợp. Khách thích lắm vì rất tiện!',
      author: 'Kasia, Owner',
    },
  ];

  return (
    <>
      {/* Header */}
      <Section className="pt-24 pb-12">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="success" className="mb-6">Kết quả thực tế</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              {t('title')}
            </h1>
            <p className="text-lg text-muted">
              Doanh nghiệp thực tế, kết quả đo lường được, câu chuyện có thật.
            </p>
          </div>
        </Container>
      </Section>

      {/* Cases */}
      {cases.map((c, idx) => (
        <Section key={idx} border>
          <Container>
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-6xl">{c.icon}</div>
                  <div>
                    <h2 className="text-3xl font-heading font-bold">{c.title}</h2>
                    <p className="text-muted">{c.subtitle}</p>
                    <Badge className="mt-2">{c.industry}</Badge>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <h3 className="font-semibold text-accent mb-1">❌ Thách thức</h3>
                    <p className="text-muted">{c.challenge}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-good mb-1">✅ Giải pháp</h3>
                    <p className="text-muted">{c.solution}</p>
                  </div>
                </div>

                <Card className="bg-panel/50 border-accent/30">
                  <p className="text-sm italic text-muted mb-2">&quot;{c.quote}&quot;</p>
                  <p className="text-xs text-accent">— {c.author}</p>
                </Card>
              </div>

              <div>
                <h3 className="font-semibold text-xl mb-6">📊 Kết quả</h3>
                <div className="grid grid-cols-2 gap-4">
                  {c.results.map((r, i) => (
                    <Card key={i} className="text-center">
                      <div className={`text-3xl font-bold mb-1 ${r.good ? 'text-good' : 'gradient-text'}`}>
                        {r.value}
                      </div>
                      <p className="text-sm text-muted">{r.label}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </Section>
      ))}

      {/* CTA */}
      <Section>
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Doanh nghiệp của bạn có thể là case study tiếp theo
            </h2>
            <p className="text-lg text-muted mb-8">
              Nhận đề xuất miễn phí trong 48 giờ. Chúng tôi sẽ phân tích và cho bạn biết AI có thể giúp bạn như thế nào.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href={`/${locale}/contact`}>
                <Button size="lg">{t('cta')}</Button>
              </Link>
              <Link href={`/${locale}/blog`}>
                <Button size="lg" variant="outline">{t('ctaSecondary')}</Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
