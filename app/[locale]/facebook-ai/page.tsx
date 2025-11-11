import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function FacebookAiPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('facebookAi');

  return (
    <>
      {/* Hero */}
      <Section className="pt-24 pb-12">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="accent" className="mb-6">Công nghệ độc quyền</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              AI TỰ ĐỘNG TẠO VIDEO QUẢNG CÁO
              <br />
              <span className="gradient-text">& TỐI ƯU NGÂN SÁCH HÀNG NGÀY</span>
            </h1>
            <p className="text-lg md:text-xl text-muted mb-8">
              Hệ thống AI quảng cáo độc quyền giúp bạn chạy quảng cáo hiệu quả mà không cần nhân viên marketing.
              Từ tạo video → chạy quảng cáo → đo lường → tối ưu — tất cả tự động.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href={`/${locale}/contact`}>
                <Button size="lg">Xem demo miễn phí</Button>
              </Link>
              <Link href={`/${locale}/technology`}>
                <Button size="lg" variant="outline">Tài liệu kỹ thuật</Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* How It Works */}
      <Section border>
        <Container>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">
            Cách hoạt động
          </h2>
          <div className="grid md:grid-cols-5 gap-6 items-center">
            <Card className="text-center">
              <div className="text-4xl mb-3">📸</div>
              <h3 className="font-semibold mb-2">Bước 1</h3>
              <p className="text-sm text-muted">Gửi ảnh sản phẩm hoặc video</p>
            </Card>
            <div className="hidden md:flex justify-center text-accent text-2xl">→</div>
            <Card className="text-center">
              <div className="text-4xl mb-3">🎬</div>
              <h3 className="font-semibold mb-2">Bước 2</h3>
              <p className="text-sm text-muted">AI tự tạo video (logo, nhạc, text)</p>
            </Card>
            <div className="hidden md:flex justify-center text-accent text-2xl">→</div>
            <Card className="text-center">
              <div className="text-4xl mb-3">🤖</div>
              <h3 className="font-semibold mb-2">Bước 3</h3>
              <p className="text-sm text-muted">AI khởi chạy đa nền tảng</p>
            </Card>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-6 items-center">
            <Card className="text-center">
              <div className="text-4xl mb-3">📊</div>
              <h3 className="font-semibold mb-2">Bước 4</h3>
              <p className="text-sm text-muted">AI tự học & tối ưu mỗi ngày</p>
            </Card>
            <Card className="text-center">
              <div className="text-4xl mb-3">💬</div>
              <h3 className="font-semibold mb-2">Bước 5</h3>
              <p className="text-sm text-muted">Báo cáo gửi Telegram mỗi sáng</p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Features */}
      <Section border>
        <Container>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">
            Tính năng nổi bật
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card hover>
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-3">AI tạo video chuyên nghiệp</h3>
              <ul className="space-y-2 text-sm text-muted">
                <li>• Tự động thêm logo, brand</li>
                <li>• Chọn nhạc phù hợp</li>
                <li>• Thêm phụ đề, hiệu ứng</li>
                <li>• Tối ưu cho từng nền tảng</li>
              </ul>
            </Card>
            <Card hover>
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold mb-3">AI tự đo lường & tối ưu</h3>
              <ul className="space-y-2 text-sm text-muted">
                <li>• Theo dõi CPC, CTR, CPA, ROI</li>
                <li>• Tự tắt quảng cáo kém hiệu quả</li>
                <li>• Tăng ngân sách cho ads tốt</li>
                <li>• A/B testing tự động</li>
              </ul>
            </Card>
            <Card hover>
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-semibold mb-3">Phân phối ngân sách thông minh</h3>
              <ul className="space-y-2 text-sm text-muted">
                <li>• Tự động điều chỉnh budget</li>
                <li>• Tối ưu theo giờ cao điểm</li>
                <li>• Dự báo chi phí & kết quả</li>
                <li>• Báo cáo chi tiết hàng ngày</li>
              </ul>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Benefits */}
      <Section border>
        <Container>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">
            Lợi ích cụ thể
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">10-15h</div>
              <p className="text-sm text-muted">Tiết kiệm mỗi tuần</p>
              <p className="text-xs text-muted mt-1">Không cần nhân viên chạy ads</p>
            </Card>
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">40-60%</div>
              <p className="text-sm text-muted">Giảm chi phí quảng cáo</p>
              <p className="text-xs text-muted mt-1">AI tối ưu liên tục</p>
            </Card>
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">2-3x</div>
              <p className="text-sm text-muted">Tăng khách hàng tiềm năng</p>
              <p className="text-xs text-muted mt-1">Quảng cáo cá nhân hoá</p>
            </Card>
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">24/7</div>
              <p className="text-sm text-muted">Theo dõi dễ dàng</p>
              <p className="text-xs text-muted mt-1">Báo cáo qua Telegram</p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Case Study */}
      <Section border>
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <Badge variant="success" className="mb-4">Case Study</Badge>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                RoyalFashion – 15 quốc gia
              </h2>
              <p className="text-lg text-muted">
                Hệ thống AI marketing đa ngôn ngữ vận hành tại 15 quốc gia châu Âu
              </p>
            </div>
            <Card className="bg-gradient-to-br from-panel to-background border-accent/30">
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-good mb-1">10,000+</div>
                  <p className="text-sm text-muted">Video ads tạo mỗi tháng</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-good mb-1">-42%</div>
                  <p className="text-sm text-muted">Chi phí quảng cáo</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-good mb-1">+260%</div>
                  <p className="text-sm text-muted">Doanh số tăng</p>
                </div>
              </div>
              <p className="text-muted text-center">
                &quot;Hệ thống hoạt động hoàn toàn tự động, không cần đội marketing riêng. AI tự tạo hàng nghìn video quảng cáo mỗi tháng cho 15 quốc gia.&quot;
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Security */}
      <Section border>
        <Container>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">
            Cam kết & Bảo mật
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="text-4xl mb-3">🔒</div>
              <h3 className="font-semibold mb-2">Bảo mật dữ liệu</h3>
              <p className="text-sm text-muted">Mã hóa & tuân thủ GDPR châu Âu</p>
            </Card>
            <Card className="text-center">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="font-semibold mb-2">Meta API chính thức</h3>
              <p className="text-sm text-muted">Chạy trên nền tảng Cloudflare Edge</p>
            </Card>
            <Card className="text-center">
              <div className="text-4xl mb-3">🛡️</div>
              <h3 className="font-semibold mb-2">Bảo vệ chiến dịch</h3>
              <p className="text-sm text-muted">Doanh thu & chiến lược tuyệt đối an toàn</p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* CTA Final */}
      <Section>
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Xem AI tự tạo video quảng cáo của bạn trong 24h
            </h2>
            <p className="text-lg text-muted mb-8">
              Đặt lịch demo để xem cách AI có thể tạo video quảng cáo chuyên nghiệp cho doanh nghiệp bạn.
            </p>
            <Link href={`/${locale}/contact`}>
              <Button size="lg">Đặt demo miễn phí ngay hôm nay</Button>
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
