import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "AeroPolicy privacy policy: how we collect, use, and protect your data. Information about cookies, advertising, and third-party services.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <span className="text-foreground font-medium">Privacy Policy</span>
      </nav>

      <h1 className="text-3xl font-bold">Privacy Policy</h1>
      <p className="text-sm text-muted">Last updated: December 30, 2026</p>

      <div className="prose prose-sm max-w-none space-y-6 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold mt-6 mb-2">Information We Collect</h2>
          <p className="text-muted">
            AeroPolicy does not require user registration or collect personal information directly.
            We may collect non-personal information automatically when you visit our site, including:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-muted mt-2">
            <li>Browser type and version</li>
            <li>Operating system</li>
            <li>Pages visited and time spent</li>
            <li>Referring website</li>
            <li>IP address (anonymized)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold mt-6 mb-2">Google Analytics</h2>
          <p className="text-muted">
            We use Google Analytics to understand how visitors interact with our site.
            Google Analytics uses cookies to collect anonymous usage data. This data
            helps us improve our content and user experience. You can opt out of
            Google Analytics by installing the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Google Analytics Opt-out Browser Add-on
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mt-6 mb-2">Advertising</h2>
          <p className="text-muted">
            We use Google AdSense to display advertisements on our site. Google AdSense
            may use cookies and web beacons to serve ads based on your prior visits to
            this or other websites. You can opt out of personalized advertising by
            visiting{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Google Ad Settings
            </a>.
          </p>
          <p className="text-muted mt-2">
            Third-party vendors, including Google, use cookies to serve ads based on
            your visits to this and other websites. You may opt out of third-party
            vendor cookies for personalized advertising by visiting{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              aboutads.info
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mt-6 mb-2">Affiliate Links</h2>
          <p className="text-muted">
            AeroPolicy contains affiliate links to third-party services including
            Skyscanner, Travelpayouts, and Amazon. When you click these links and
            make a purchase, we may earn a commission at no additional cost to you.
            These links are clearly marked with appropriate disclosures.
          </p>
          <p className="text-muted mt-2">
            We only recommend products and services that we believe provide value
            to our users. Affiliate partnerships do not influence our data or policy
            information.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mt-6 mb-2">Cookies</h2>
          <p className="text-muted">
            Cookies are small text files stored on your device. We use cookies for:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-muted mt-2">
            <li><strong>Analytics cookies</strong> — to understand site usage (Google Analytics)</li>
            <li><strong>Advertising cookies</strong> — to serve relevant ads (Google AdSense)</li>
            <li><strong>Functional cookies</strong> — to remember your preferences</li>
          </ul>
          <p className="text-muted mt-2">
            You can control cookies through your browser settings. Disabling cookies
            may affect your experience on our site.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mt-6 mb-2">Data Accuracy</h2>
          <p className="text-muted">
            AeroPolicy provides airline policy, baggage, tax, and fare penalty data
            sourced from official airline publications and GDS systems. While we
            strive for accuracy, airline policies change frequently. Always verify
            critical information directly with the airline before making booking decisions.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mt-6 mb-2">Third-Party Links</h2>
          <p className="text-muted">
            Our site contains links to external websites. We are not responsible for
            the privacy practices or content of these third-party sites. We encourage
            you to review the privacy policies of any external sites you visit.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mt-6 mb-2">Changes to This Policy</h2>
          <p className="text-muted">
            We may update this privacy policy from time to time. Changes will be
            posted on this page with an updated revision date.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mt-6 mb-2">Contact</h2>
          <p className="text-muted">
            If you have questions about this privacy policy, please contact us
            through our website.
          </p>
        </section>
      </div>
    </div>
  );
}
