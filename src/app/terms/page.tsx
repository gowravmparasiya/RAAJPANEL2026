import type { Metadata } from "next";
import { BrandName } from "@/components/ui/BrandName";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description: "Terms and Conditions of use for the RAAJPANEL website.",
  path: "/terms",
});

export default function TermsPage() {

  return (

    <div className="pt-32 pb-20 bg-brand-background min-h-screen">

      <div className="container mx-auto px-6 max-w-4xl">

        <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-primary mb-8">Terms of Service</h1>

        

        <div className="prose prose-lg text-brand-primary/80 prose-headings:text-brand-primary prose-headings:font-serif prose-a:text-brand-secondary max-w-none">

          <p className="mb-6">Last updated: August 2026</p>

          

          <h2 className="text-2xl font-bold mt-10 mb-4">1. Agreement to Terms</h2>

          <p className="mb-6">

            By viewing or using this website, which can be accessed at raajpanel.com, you are agreeing to be bound by these website Terms and Conditions of Use and agree that you are responsible for the agreement with any applicable local laws. If you disagree with any of these terms, you are prohibited from accessing this site. The materials contained in this website are protected by copyright and trade mark law.

          </p>



          <h2 className="text-2xl font-bold mt-10 mb-4">2. Use License</h2>

          <p className="mb-6">

            Permission is granted to temporarily download one copy of the materials on <BrandName />&apos;s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:

          </p>

          <ul className="list-disc pl-6 mb-6 space-y-2">

            <li>modify or copy the materials;</li>

            <li>use the materials for any commercial purpose or for any public display;</li>

            <li>attempt to reverse engineer any software contained on <BrandName />&apos;s website;</li>

            <li>remove any copyright or other proprietary notations from the materials; or</li>

            <li>transferring the materials to another person or &quot;mirror&quot; the materials on any other server.</li>

          </ul>



          <h2 className="text-2xl font-bold mt-10 mb-4">3. Disclaimer</h2>

          <p className="mb-6">

            All the materials on <BrandName />&apos;s website are provided &quot;as is&quot;. <BrandName /> makes no warranties, may it be expressed or implied, therefore negates all other warranties. Furthermore, <BrandName /> does not make any representations concerning the accuracy or reliability of the use of the materials on its website or otherwise relating to such materials or any sites linked to this website.

          </p>



          <h2 className="text-2xl font-bold mt-10 mb-4">4. Limitations</h2>

          <p className="mb-6">

            <BrandName /> or its suppliers will not be hold accountable for any damages that will arise with the use or inability to use the materials on <BrandName />&apos;s website, even if <BrandName /> or an authorize representative of this website has been notified, orally or written, of the possibility of such damage.

          </p>



          <h2 className="text-2xl font-bold mt-10 mb-4">5. Governing Law</h2>

          <p className="mb-6">

            Any claim related to <BrandName />&apos;s website shall be governed by the laws of India without regards to its conflict of law provisions.

          </p>

        </div>

      </div>

    </div>

  );

}

