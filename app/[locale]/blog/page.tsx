import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import Link from 'next/link';

export default function BlogPage({ params: { locale } }: { params: { locale: string } }) {
  const articles = [
    {
      title: '5 cách để AI giúp quán bạn có thêm khách mỗi ngày',
      excerpt: 'Khám phá 5 chiến lược AI marketing đơn giản nhưng hiệu quả dành cho nhà hàng và quán cafe.',
      category: 'Marketing',
      readTime: '5 phút đọc',
      date: '15/03/2025',
    },
    {
      title: 'Cách AI tự tạo video quảng cáo tăng 3 lần lượt tiếp cận',
      excerpt: 'Tìm hiểu cách AI có thể tự động tạo video quảng cáo chuyên nghiệp và tối ưu hiệu suất.',
      category: 'AI Technology',
      readTime: '7 phút đọc',
      date: '12/03/2025',
    },
    {
      title: 'Làm sao để đo lường hiệu quả quảng cáo tự động',
      excerpt: 'Hướng dẫn chi tiết về các chỉ số CPC, CTR, CPA, ROI và cách AI tối ưu chúng.',
      category: 'Analytics',
      readTime: '6 phút đọc',
      date: '10/03/2025',
    },
    {
      title: 'Case Study: VietTaste tăng 230% khách sau 2 tháng',
      excerpt: 'Câu chuyện thực tế về cách một quán phở ở Krakow tăng trưởng nhanh chóng với AI.',
      category: 'Case Study',
      readTime: '8 phút đọc',
      date: '08/03/2025',
    },
    {
      title: 'Tại sao doanh nghiệp nhỏ cần AI marketing ngay hôm nay',
      excerpt: 'Phân tích xu hướng và lý do tại sao AI không còn là "nice to have" mà là "must have".',
      category: 'Trends',
      readTime: '5 phút đọc',
      date: '05/03/2025',
    },
    {
      title: 'So sánh: AI Marketing vs Marketing truyền thống',
      excerpt: 'Chi phí, hiệu quả, thời gian và kết quả - So sánh chi tiết giữa 2 phương pháp.',
      category: 'Comparison',
      readTime: '10 phút đọc',
      date: '01/03/2025',
    },
  ];

  return (
    <>
      <Section className="pt-24 pb-12">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              Blog & Tài nguyên
            </h1>
            <p className="text-lg text-muted">
              Kiến thức, case studies và hướng dẫn về AI marketing cho doanh nghiệp nhỏ.
            </p>
          </div>
        </Container>
      </Section>

      <Section border>
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, idx) => (
              <Card key={idx} hover className="flex flex-col">
                <div className="aspect-video bg-gradient-to-br from-panel to-background rounded-lg mb-4 flex items-center justify-center text-4xl">
                  📝
                </div>
                <Badge className="mb-3 w-fit">{article.category}</Badge>
                <h3 className="text-xl font-semibold mb-2">{article.title}</h3>
                <p className="text-sm text-muted mb-4 flex-grow">{article.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-muted pt-4 border-t border-white/10">
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Newsletter */}
      <Section>
        <Container>
          <Card className="max-w-2xl mx-auto text-center p-8">
            <h2 className="text-2xl font-heading font-bold mb-4">
              Nhận bài viết mới qua email
            </h2>
            <p className="text-muted mb-6">
              Đăng ký để nhận insights về AI marketing và case studies mới nhất.
            </p>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="email@example.com"
                className="flex-1 px-4 py-3 rounded-lg bg-background border border-white/10 text-ink placeholder:text-muted focus:outline-none focus:border-accent"
              />
              <button className="px-6 py-3 rounded-lg gradient-bg text-background font-semibold hover:scale-105 transition-transform">
                Đăng ký
              </button>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
