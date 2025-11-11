import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function HomePage({ params: { locale } }: { params: { locale: string } }) {
  const tHero = useTranslations('hero');
  const tBenefits = useTranslations('benefits');
  const tHow = useTranslations('howItWorks');
  const tSolutions = useTranslations('solutions');
  const tFacebook = useTranslations('facebookAi');
  const tCases = useTranslations('caseStudies');

  return (
    <>
      {/* HERO SECTION */}
      <Section className="pt-24 pb-16">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="accent" className="mb-6">
                {tHero('badge')}
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
                {tHero('title')}
                <br />
                <span className="gradient-text">{tHero('titleHighlight')}</span>
              </h1>
              <p className="text-lg md:text-xl text-muted mb-8 leading-relaxed">
                {tHero('subtitle')}
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <Link href={`/${locale}/contact`}>
                  <Button size="lg">{tHero('cta')}</Button>
                </Link>
                <Link href="#how-it-works">
                  <Button size="lg" variant="outline">
                    {tHero('ctaSecondary')}
                  </Button>
                </Link>
              </div>
              <div className="flex flex-wrap gap-3">
                <Badge variant="success">{tHero('pill1')}</Badge>
                <Badge variant="success">{tHero('pill2')}</Badge>
                <Badge variant="success">{tHero('pill3')}</Badge>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-panel to-background border border-white/10 rounded-2xl flex items-center justify-center text-muted">
                <div className="text-center">
                  <div className="text-6xl mb-4">🎥</div>
                  <p>VIDEO DEMO</p>
                  <p className="text-sm">Chat Telegram → AI → Ads → Reports</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* BENEFITS SECTION */}
      <Section border>
        <Container>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">
            {tBenefits('title')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card hover>
              <h3 className="font-semibold mb-2">{tBenefits('benefit1Title')}</h3>
              <p className="text-sm text-muted">{tBenefits('benefit1Desc')}</p>
            </Card>
            <Card hover>
              <h3 className="font-semibold mb-2">{tBenefits('benefit2Title')}</h3>
              <p className="text-sm text-muted">{tBenefits('benefit2Desc')}</p>
            </Card>
            <Card hover>
              <h3 className="font-semibold mb-2">{tBenefits('benefit3Title')}</h3>
              <p className="text-sm text-muted">{tBenefits('benefit3Desc')}</p>
            </Card>
            <Card hover>
              <h3 className="font-semibold mb-2">{tBenefits('benefit4Title')}</h3>
              <p className="text-sm text-muted">{tBenefits('benefit4Desc')}</p>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-1">+260%</div>
              <p className="text-sm text-muted">Doanh thu (RoyalFashion)</p>
            </Card>
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-1">-42%</div>
              <p className="text-sm text-muted">Chi phí quảng cáo</p>
            </Card>
            <Card className="text-center">
              <div className="text-4xl font-bold gradient-text mb-1">99.9%</div>
              <p className="text-sm text-muted">Uptime hạ tầng</p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* HOW IT WORKS */}
      <Section border id="how-it-works">
        <Container>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">
            {tHow('title')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card hover>
              <h3 className="font-semibold mb-2">{tHow('step1Title')}</h3>
              <p className="text-sm text-muted">{tHow('step1Desc')}</p>
            </Card>
            <Card hover>
              <h3 className="font-semibold mb-2">{tHow('step2Title')}</h3>
              <p className="text-sm text-muted">{tHow('step2Desc')}</p>
            </Card>
            <Card hover>
              <h3 className="font-semibold mb-2">{tHow('step3Title')}</h3>
              <p className="text-sm text-muted">{tHow('step3Desc')}</p>
            </Card>
            <Card hover>
              <h3 className="font-semibold mb-2">{tHow('step4Title')}</h3>
              <p className="text-sm text-muted">{tHow('step4Desc')}</p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* SOLUTIONS */}
      <Section border>
        <Container>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">
            {tSolutions('title')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card hover>
              <h3 className="text-xl font-semibold mb-4">{tSolutions('restaurant.title')}</h3>
              <ul className="space-y-2 text-sm text-muted mb-4">
                <li>• {tSolutions('restaurant.feature1')}</li>
                <li>• {tSolutions('restaurant.feature2')}</li>
                <li>• {tSolutions('restaurant.feature3')}</li>
              </ul>
              <p className="text-xs text-good">{tSolutions('restaurant.case')}</p>
            </Card>
            <Card hover>
              <h3 className="text-xl font-semibold mb-4">{tSolutions('beauty.title')}</h3>
              <ul className="space-y-2 text-sm text-muted mb-4">
                <li>• {tSolutions('beauty.feature1')}</li>
                <li>• {tSolutions('beauty.feature2')}</li>
                <li>• {tSolutions('beauty.feature3')}</li>
              </ul>
              <p className="text-xs text-good">{tSolutions('beauty.case')}</p>
            </Card>
            <Card hover>
              <h3 className="text-xl font-semibold mb-4">{tSolutions('retail.title')}</h3>
              <ul className="space-y-2 text-sm text-muted mb-4">
                <li>• {tSolutions('retail.feature1')}</li>
                <li>• {tSolutions('retail.feature2')}</li>
                <li>• {tSolutions('retail.feature3')}</li>
              </ul>
              <p className="text-xs text-good">{tSolutions('retail.case')}</p>
            </Card>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link href={`/${locale}/solutions`}>
              <Button>{tSolutions('cta')}</Button>
            </Link>
            <Link href={`/${locale}/case-studies`}>
              <Button variant="outline">{tSolutions('ctaSecondary')}</Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* FACEBOOK AI */}
      <Section border>
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                {tFacebook('title')}
              </h2>
              <ul className="space-y-4 mb-8">
                <li className="text-muted">{tFacebook('feature1')}</li>
                <li className="text-muted">{tFacebook('feature2')}</li>
                <li className="text-muted">{tFacebook('feature3')}</li>
              </ul>
              <div className="flex flex-wrap gap-4 mb-4">
                <Link href={`/${locale}/facebook-ai`}>
                  <Button>{tFacebook('cta')}</Button>
                </Link>
                <Link href={`/${locale}/technology`}>
                  <Button variant="outline">{tFacebook('ctaSecondary')}</Button>
                </Link>
              </div>
              <p className="text-sm text-good">{tFacebook('case')}</p>
            </div>
            <div className="aspect-video bg-gradient-to-br from-panel to-background border border-white/10 rounded-2xl flex items-center justify-center text-muted">
              <div className="text-center">
                <div className="text-6xl mb-4">🎬</div>
                <p>AI VIDEO CREATION</p>
                <p className="text-sm">Image → Video → Optimization</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* CASE STUDIES */}
      <Section border>
        <Container>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">
            {tCases('title')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card hover>
              <div className="aspect-video bg-gradient-to-br from-accent/20 to-accent-2/20 rounded-lg mb-4 flex items-center justify-center text-4xl">
                👑
              </div>
              <h3 className="text-xl font-semibold mb-2">{tCases('royal.title')}</h3>
              <p className="text-sm text-muted">{tCases('royal.desc')}</p>
            </Card>
            <Card hover>
              <div className="aspect-video bg-gradient-to-br from-accent/20 to-accent-2/20 rounded-lg mb-4 flex items-center justify-center text-4xl">
                🍜
              </div>
              <h3 className="text-xl font-semibold mb-2">{tCases('viet.title')}</h3>
              <p className="text-sm text-muted">{tCases('viet.desc')}</p>
            </Card>
            <Card hover>
              <div className="aspect-video bg-gradient-to-br from-accent/20 to-accent-2/20 rounded-lg mb-4 flex items-center justify-center text-4xl">
                💅
              </div>
              <h3 className="text-xl font-semibold mb-2">{tCases('nail.title')}</h3>
              <p className="text-sm text-muted">{tCases('nail.desc')}</p>
            </Card>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link href={`/${locale}/contact`}>
              <Button size="lg">{tCases('cta')}</Button>
            </Link>
            <Link href={`/${locale}/blog`}>
              <Button size="lg" variant="outline">
                {tCases('ctaSecondary')}
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
