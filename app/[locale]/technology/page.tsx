import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function TechnologyPage({ params: { locale } }: { params: { locale: string } }) {
  return (
    <>
      <Section className="pt-24 pb-12">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="accent" className="mb-6">Enterprise-grade Technology</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              Công nghệ & Hạ tầng
            </h1>
            <p className="text-lg text-muted">
              Nền tảng được xây dựng với công nghệ hàng đầu, đảm bảo tốc độ, bảo mật và khả năng mở rộng.
            </p>
          </div>
        </Container>
      </Section>

      {/* Tech Stack */}
      <Section border>
        <Container>
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Tech Stack</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card hover>
              <h3 className="text-xl font-semibold mb-4">🧠 AI Engine</h3>
              <ul className="space-y-2 text-sm text-muted">
                <li>• OpenAI GPT-4 & Claude</li>
                <li>• Google Cloud AI</li>
                <li>• Custom ML models</li>
                <li>• Real-time learning</li>
              </ul>
            </Card>
            <Card hover>
              <h3 className="text-xl font-semibold mb-4">☁️ Infrastructure</h3>
              <ul className="space-y-2 text-sm text-muted">
                <li>• Cloudflare Edge Network</li>
                <li>• Google Cloud Platform</li>
                <li>• 99.9% uptime SLA</li>
                <li>• Auto-scaling</li>
              </ul>
            </Card>
            <Card hover>
              <h3 className="text-xl font-semibold mb-4">🔐 Security</h3>
              <ul className="space-y-2 text-sm text-muted">
                <li>• GDPR compliant</li>
                <li>• End-to-end encryption</li>
                <li>• Daily backups</li>
                <li>• SOC 2 certified</li>
              </ul>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Integrations */}
      <Section border>
        <Container>
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Tích hợp sẵn</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Telegram', 'Facebook', 'Instagram', 'TikTok', 'YouTube', 'Google Ads', 'Email', 'CRM'].map((platform) => (
              <Card key={platform} className="text-center py-6">
                <p className="font-semibold">{platform}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Architecture */}
      <Section border>
        <Container>
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Kiến trúc hệ thống</h2>
          <Card className="max-w-4xl mx-auto p-8">
            <div className="space-y-4 text-center">
              <div className="text-sm text-muted">Doanh nghiệp</div>
              <div className="text-2xl">↓</div>
              <div className="font-semibold">Telegram / Website</div>
              <div className="text-2xl">↓</div>
              <div className="font-semibold gradient-text">AI Engine</div>
              <div className="text-2xl">↓</div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-sm">Quảng cáo</div>
                <div className="text-sm">Báo cáo</div>
                <div className="text-sm">CRM</div>
              </div>
            </div>
          </Card>
        </Container>
      </Section>

      {/* Performance */}
      <Section border>
        <Container>
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Hiệu suất</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">99.9%</div>
              <p className="text-sm text-muted">Uptime</p>
            </Card>
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">&lt;100ms</div>
              <p className="text-sm text-muted">Response time</p>
            </Card>
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">1M+</div>
              <p className="text-sm text-muted">Requests/day</p>
            </Card>
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">15</div>
              <p className="text-sm text-muted">Countries</p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section>
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-heading font-bold mb-6">
              Muốn tìm hiểu kỹ thuật hơn?
            </h2>
            <p className="text-lg text-muted mb-8">
              Yêu cầu tài liệu kỹ thuật chi tiết hoặc đặt lịch gặp team technical.
            </p>
            <Link href={`/${locale}/contact`}>
              <Button size="lg">Yêu cầu tài liệu kỹ thuật</Button>
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
