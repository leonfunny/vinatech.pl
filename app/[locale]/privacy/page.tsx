import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

export default function PrivacyPage() {
  return (
    <Section className="pt-24">
      <Container size="md">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-8">Privacy Policy</h1>
        <div className="prose prose-invert max-w-none space-y-6 text-muted">
          <p>Last updated: March 2025</p>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">1. Introduction</h2>
          <p>
            Bottu.ai / Zentre.ai (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our AI automation platform.
          </p>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">2. Information We Collect</h2>
          <p>We collect information that you provide directly to us, including:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Name, email address, phone number</li>
            <li>Business information</li>
            <li>Usage data and analytics</li>
            <li>Communication preferences</li>
          </ul>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide and improve our services</li>
            <li>Communicate with you about our services</li>
            <li>Analyze usage patterns</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">4. GDPR Compliance</h2>
          <p>
            We comply with the General Data Protection Regulation (GDPR) and ensure that all data processing activities meet EU data protection standards.
          </p>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">5. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.
          </p>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">6. Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Access your personal data</li>
            <li>Rectify inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Object to data processing</li>
            <li>Data portability</li>
          </ul>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">7. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at:
            <br />
            Email: privacy@bottu.ai
            <br />
            Telegram: @bottu_ai
          </p>
        </div>
      </Container>
    </Section>
  );
}
