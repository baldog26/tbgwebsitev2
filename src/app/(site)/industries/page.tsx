import { entries } from "@/content/registry";
import { staticPages } from "@/content/pages";
import { staticMetadata } from "@/lib/seo/routes";
import { HubTemplate } from "@/templates/HubTemplate";

export const metadata = staticMetadata("industries");
const p = staticPages.industries;

export default function IndustriesHub() {
  return (
    <HubTemplate
      path={p.path} name={p.name} title={p.title} description={p.description} h1={p.h1}
      eyebrow="Industries"
      intro="A clinic calls it intake. A contractor calls it paperwork. An agency calls it onboarding. Underneath, it's the same thing: work that follows the same steps every time and still waits on one person."
      gridHeading="Industries we build for"
      items={entries("industry")}
      ctaSrc="industries-hub"
      faqs={[
        { q: "Do you work with industries not listed here?", a: "Yes. We also work with professional services firms, e-commerce and consumer brands, real estate and property management, recruiting and staffing, financial services and logistics teams. If work waits on one person, the approach is the same." },
        { q: "Do you need industry-specific software experience?", a: "We build inside the tools your industry already uses, like Procore, ServiceTitan, Jobber, Mindbody or SimplePractice, and connect them to the rest of your stack with APIs and automation tools." },
        { q: "Can you work with regulated businesses?", a: "Yes, with care. We research the rules that apply before we build, keep sensitive client or patient details out of AI tools unless cleared, and your compliance advisor signs off on policy." },
      ]}
    />
  );
}
