import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function AboutPage({ params: { locale } }: { params: { locale: string } }) {
  return (
    <>
      <Section className="pt-24 pb-12">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="accent" className="mb-6">Our Story</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              Từ RoyalFashion đến Bottu.ai
            </h1>
            <p className="text-lg text-muted">
              Hành trình xây dựng hệ thống AI thực chiến từ kinh nghiệm vận hành top 100 website Ba Lan.
            </p>
          </div>
        </Container>
      </Section>

      {/* Story */}
      <Section border>
        <Container>
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-heading font-bold mb-6">Chúng tôi là ai</h2>
              <div className="space-y-4 text-muted">
                <p>
                  Đội ngũ sáng lập từng phát triển <strong className="text-ink">RoyalFashion</strong> – hệ thống thương mại điện tử vận hành tại <strong className="text-ink">15 quốc gia châu Âu</strong>, trong đó RoyalFashion.pl nằm trong <strong className="text-ink">Top 100 website lớn nhất Ba Lan</strong>.
                </p>
                <p>
                  Với hơn <strong className="text-ink">10 năm kinh nghiệm</strong> vận hành và tối ưu hóa quảng cáo trị giá hơn <strong className="text-ink">10 triệu EUR mỗi năm</strong>, chúng tôi hiểu rõ thách thức của doanh nghiệp khi muốn scale marketing.
                </p>
                <p>
                  Chúng tôi mang kinh nghiệm đó để xây dựng <strong className="text-ink">nền tảng AI Automation cho SMEs</strong>, giúp mọi doanh nghiệp nhỏ vận hành như tập đoàn lớn.
                </p>
              </div>
            </div>
            <div className="aspect-video bg-gradient-to-br from-panel to-background border border-white/10 rounded-2xl flex items-center justify-center text-6xl">
              🚀
            </div>
          </div>
        </Container>
      </Section>

      {/* Mission */}
      <Section border>
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-heading font-bold mb-6">Sứ mệnh</h2>
            <p className="text-2xl font-semibold gradient-text mb-6">
              &quot;Biến công nghệ phức tạp thành công cụ đơn giản cho mọi người.&quot;
            </p>
            <p className="text-lg text-muted">
              Chúng tôi tin rằng mọi doanh nghiệp nhỏ đều xứng đáng có công nghệ tầm tập đoàn. Không cần đội IT, không cần ngân sách khủng – chỉ cần AI.
            </p>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section border>
        <Container>
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Giá trị cốt lõi</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card hover className="text-center">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="text-xl font-semibold mb-3">Đơn giản hoá</h3>
              <p className="text-sm text-muted">
                Công nghệ phức tạp phải được đơn giản hoá để mọi người có thể sử dụng.
              </p>
            </Card>
            <Card hover className="text-center">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-3">Kết quả thực tế</h3>
              <p className="text-sm text-muted">
                Chúng tôi chỉ tập trung vào những gì mang lại kết quả đo lường được.
              </p>
            </Card>
            <Card hover className="text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-semibold mb-3">Đồng hành lâu dài</h3>
              <p className="text-sm text-muted">
                Thành công của bạn là thành công của chúng tôi. Chúng tôi đồng hành từ ngày đầu.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Timeline */}
      <Section border>
        <Container>
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Hành trình</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <Card>
              <div className="flex items-start gap-4">
                <Badge variant="accent">2014</Badge>
                <div>
                  <h3 className="font-semibold mb-1">RoyalFashion ra đời</h3>
                  <p className="text-sm text-muted">Khởi đầu từ Ba Lan, mở rộng ra châu Âu</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-start gap-4">
                <Badge variant="accent">2018</Badge>
                <div>
                  <h3 className="font-semibold mb-1">Mở rộng 15 quốc gia</h3>
                  <p className="text-sm text-muted">Top 100 website lớn nhất Ba Lan</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-start gap-4">
                <Badge variant="accent">2022</Badge>
                <div>
                  <h3 className="font-semibold mb-1">Phát triển AI marketing system</h3>
                  <p className="text-sm text-muted">Tự động hoá toàn bộ quy trình marketing</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-start gap-4">
                <Badge variant="success">2024</Badge>
                <div>
                  <h3 className="font-semibold mb-1">Ra mắt Bottu.ai / Zentre.ai</h3>
                  <p className="text-sm text-muted">Mang công nghệ AI đến SMEs toàn cầu</p>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Stats */}
      <Section border>
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">10+</div>
              <p className="text-sm text-muted">Năm kinh nghiệm</p>
            </Card>
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">15</div>
              <p className="text-sm text-muted">Quốc gia</p>
            </Card>
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">10M+</div>
              <p className="text-sm text-muted">EUR ads/năm</p>
            </Card>
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">100+</div>
              <p className="text-sm text-muted">Doanh nghiệp</p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section>
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-heading font-bold mb-6">
              Bắt đầu hành trình AI của bạn
            </h2>
            <p className="text-lg text-muted mb-8">
              Hãy để chúng tôi giúp doanh nghiệp bạn vận hành thông minh hơn với AI.
            </p>
            <Link href={`/${locale}/contact`}>
              <Button size="lg">Liên hệ với chúng tôi</Button>
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
