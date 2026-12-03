import type { Metadata } from "next";
import { BrandName } from "@/components/ui/BrandName";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "Privacy Policy for RAAJPANEL by Raaj Wood Products (India).",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 pb-20 bg-brand-background min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-primary mb-8">Privacy Policy</h1>
        
        <div className="prose prose-lg text-brand-primary/80 prose-headings:text-brand-primary prose-headings:font-serif prose-a:text-brand-secondary max-w-none">
          <p className="mb-6">Last updated: August 2026</p>
          
          <h2 className="text-2xl font-bold mt-10 mb-4">1. Introduction</h2>
          <p className="mb-6">
            Welcome to <BrandName />. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4">2. The Data We Collect About You</h2>
          <p className="mb-6">
            Personal data, or personal information, means any information about an individual from which that person can be identified. We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
            <li><strong>Contact Data</strong> includes billing address, delivery address, email address and telephone numbers.</li>
            <li><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform, and other technology on the devices you use to access this website.</li>
            <li><strong>Usage Data</strong> includes information about how you use our website, products and services.</li>
          </ul>

          <h2 className="text-2xl font-bold mt-10 mb-4">3. How We Use Your Personal Data</h2>
          <p className="mb-6">
            We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
            <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
            <li>Where we need to comply with a legal obligation.</li>
          </ul>

          <h2 className="text-2xl font-bold mt-10 mb-4">4. Data Security</h2>
          <p className="mb-6">
            We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4">5. Contact Details</h2>
          <p className="mb-6">
            If you have any questions about this privacy policy or our privacy practices, please contact us in the following ways:<br/>
            Email address: office@raajpanel.com<br/>
            Postal address: Raaj Wood Products (India), No. 42/2, NH 4, Tumkur Rd, Vishweshwarapura, Bengaluru, Karnataka 562123, India
          </p>
        </div>
      </div>
    </div>
  );
}
