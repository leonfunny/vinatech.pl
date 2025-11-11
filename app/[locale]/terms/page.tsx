import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

export default function TermsPage() {
  return (
    <Section className="pt-24">
      <Container size="md">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-8">Terms of Service</h1>
        <div className="prose prose-invert max-w-none space-y-6 text-muted">
          <p>Last updated: March 2025</p>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">1. Agreement to Terms</h2>
          <p>
            By accessing or using Bottu.ai / Zentre.ai services, you agree to be bound by these Terms of Service and all applicable laws and regulations.
          </p>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">2. Use of Services</h2>
          <p>Our services are provided on a subscription or pay-per-performance basis. You agree to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide accurate information</li>
            <li>Use services lawfully</li>
            <li>Not abuse or misuse the platform</li>
            <li>Maintain security of your account</li>
          </ul>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">3. Payment Terms</h2>
          <p>
            Our pay-per-performance model means you only pay when agreed-upon results are achieved. Specific terms will be outlined in your service agreement.
          </p>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">4. Intellectual Property</h2>
          <p>
            All content, features, and functionality are owned by Bottu.ai / Zentre.ai and protected by international copyright, trademark, and other intellectual property laws.
          </p>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">5. Limitation of Liability</h2>
          <p>
            We strive to provide reliable services, but we cannot guarantee uninterrupted or error-free operation. Our liability is limited as per your service agreement.
          </p>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">6. Termination</h2>
          <p>
            We reserve the right to terminate or suspend access to our services for violations of these terms or for any other reason at our discretion.
          </p>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">7. Changes to Terms</h2>
          <p>
            We may update these terms from time to time. Continued use of services after changes constitutes acceptance of new terms.
          </p>

          <h2 className="text-2xl font-semibold text-ink mt-8 mb-4">8. Contact</h2>
          <p>
            For questions about these Terms, contact us at:
            <br />
            Email: legal@bottu.ai
            <br />
            Telegram: @bottu_ai
          </p>
        </div>
      </Container>
    </Section>
  );
}
