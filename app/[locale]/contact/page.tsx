'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function ContactPage({ params: { locale } }: { params: { locale: string } }) {
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    industry: '',
    goal: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, locale }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          business: '',
          industry: '',
          goal: '',
          email: '',
          phone: '',
          message: '',
        });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Section className="pt-24 pb-12">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="accent" className="mb-6">Miễn phí 100%</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              Đặt demo miễn phí 20 phút
            </h1>
            <p className="text-lg text-muted">
              Chỉ cần 20 phút – Xem AI có thể giúp doanh nghiệp bạn ra sao. Chúng tôi phản hồi trong 30 phút.
            </p>
          </div>
        </Container>
      </Section>

      <Section border>
        <Container>
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <Card className="p-8">
              <h2 className="text-2xl font-heading font-bold mb-6">Thông tin liên hệ</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Tên của bạn *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 text-ink placeholder:text-muted focus:outline-none focus:border-accent"
                    placeholder="Nguyễn Văn A"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Tên doanh nghiệp *</label>
                  <input
                    type="text"
                    name="business"
                    value={formData.business}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 text-ink placeholder:text-muted focus:outline-none focus:border-accent"
                    placeholder="ABC Company"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Ngành nghề *</label>
                  <select
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 text-ink focus:outline-none focus:border-accent"
                  >
                    <option value="">Chọn ngành nghề</option>
                    <option value="restaurant">Nhà hàng / Cafe</option>
                    <option value="beauty">Nail / Salon / Spa</option>
                    <option value="retail">Bán lẻ / Bán buôn</option>
                    <option value="services">Dịch vụ & Thương mại</option>
                    <option value="other">Khác</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Mục tiêu *</label>
                  <select
                    name="goal"
                    value={formData.goal}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 text-ink focus:outline-none focus:border-accent"
                  >
                    <option value="">Chọn mục tiêu</option>
                    <option value="increase-customers">Tăng khách hàng</option>
                    <option value="reduce-costs">Giảm chi phí marketing</option>
                    <option value="automate">Tự động hóa vận hành</option>
                    <option value="facebook-ai">Facebook AI Ads</option>
                    <option value="consultation">Tư vấn tổng thể</option>
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 text-ink placeholder:text-muted focus:outline-none focus:border-accent"
                      placeholder="email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Số điện thoại</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 text-ink placeholder:text-muted focus:outline-none focus:border-accent"
                      placeholder="+48 123 456 789"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Ghi chú thêm (tùy chọn)</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 text-ink placeholder:text-muted focus:outline-none focus:border-accent resize-none"
                    placeholder="Cho chúng tôi biết thêm về doanh nghiệp của bạn..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? 'Đang gửi...' : 'Gửi yêu cầu'}
                </Button>

                {status === 'success' && (
                  <div className="p-4 rounded-lg bg-good/20 border border-good/30 text-good text-sm">
                    ✓ Cảm ơn! Chúng tôi sẽ liên hệ bạn trong vòng 30 phút qua Telegram hoặc Email.
                  </div>
                )}

                {status === 'error' && (
                  <div className="p-4 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 text-sm">
                    ✗ Có lỗi xảy ra. Vui lòng thử lại hoặc liên hệ trực tiếp qua Telegram.
                  </div>
                )}

                <p className="text-xs text-muted text-center">
                  * Yêu cầu sẽ được gửi vào Telegram & CRM tự động.
                </p>
              </form>
            </Card>

            {/* Info */}
            <div className="space-y-6">
              <Card>
                <h3 className="text-xl font-semibold mb-4">📞 Liên hệ trực tiếp</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-muted mb-1">Telegram</p>
                    <a href="https://t.me/bottu_ai" className="text-accent hover:underline">
                      @bottu_ai
                    </a>
                  </div>
                  <div>
                    <p className="text-muted mb-1">Email</p>
                    <a href="mailto:hello@bottu.ai" className="text-accent hover:underline">
                      hello@bottu.ai
                    </a>
                  </div>
                  <div>
                    <p className="text-muted mb-1">Hotline</p>
                    <a href="tel:+48123456789" className="text-accent hover:underline">
                      +48 123 456 789
                    </a>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-xl font-semibold mb-4">⏱️ Quy trình</h3>
                <ol className="space-y-3 text-sm text-muted">
                  <li>1. Điền form hoặc nhắn Telegram</li>
                  <li>2. Chúng tôi phản hồi trong 30 phút</li>
                  <li>3. Đặt lịch demo 20 phút</li>
                  <li>4. Xem hệ thống hoạt động thực tế</li>
                  <li>5. Nhận đề xuất & báo giá</li>
                </ol>
              </Card>

              <Card>
                <h3 className="text-xl font-semibold mb-4">✅ Cam kết</h3>
                <ul className="space-y-2 text-sm text-muted">
                  <li>✓ Demo 100% miễn phí</li>
                  <li>✓ Không bắt buộc cam kết</li>
                  <li>✓ Phản hồi trong 30 phút</li>
                  <li>✓ Tư vấn chuyên nghiệp</li>
                </ul>
              </Card>

              <div className="aspect-video bg-gradient-to-br from-panel to-background border border-white/10 rounded-2xl flex items-center justify-center text-6xl">
                💬
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
