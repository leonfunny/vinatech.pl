import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function NotFound() {
  return (
    <Section className="pt-24">
      <Container>
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-8xl mb-6">404</div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Trang không tồn tại
          </h1>
          <p className="text-lg text-muted mb-8">
            Rất tiếc, chúng tôi không tìm thấy trang bạn đang tìm kiếm.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Link href="/vi">
              <Button>Về trang chủ</Button>
            </Link>
            <Link href="/vi/contact">
              <Button variant="outline">Liên hệ hỗ trợ</Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card hover>
              <h3 className="font-semibold mb-2">🏠 Trang chủ</h3>
              <p className="text-sm text-muted">Khám phá dịch vụ AI của chúng tôi</p>
            </Card>
            <Card hover>
              <h3 className="font-semibold mb-2">📚 Blog</h3>
              <p className="text-sm text-muted">Đọc case studies và insights</p>
            </Card>
            <Card hover>
              <h3 className="font-semibold mb-2">💬 Liên hệ</h3>
              <p className="text-sm text-muted">Đặt demo miễn phí 20 phút</p>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}
