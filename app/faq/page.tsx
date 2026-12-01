import type { Metadata } from 'next'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { SectionHeading } from '@/components/site/section-heading'
import { getTenantSettingsData } from '@/lib/data-loader'
import { getSiteContentSafe, siteContentMetadata } from '@/lib/site-content/site-content'
import { buildFaqPageSchema, serializeJsonLd } from '@/lib/seo-schema'

export async function generateMetadata(): Promise<Metadata> {
  return siteContentMetadata('/faq', 'en', {
    title: 'FAQ',
    description: 'Answers on MOQ, tolerances, materials, finishes, lead time, sampling, and inspection for OEM sheet-metal stamping.',
  })
}

export default async function FaqPage() {
  const [settings, snapshot] = await Promise.all([getTenantSettingsData(), getSiteContentSafe('en')])
  const faqs = settings.faqs
  const faqSchema = buildFaqPageSchema(faqs.map((f) => ({ question: f.q, answer: f.a })))

  const body = (
    <div className="bg-white py-16 lg:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="FAQ"
          title="Procurement questions, answered."
          description="Practical technical and commercial guidance for buyers evaluating Jiangsu Yaguang OEM sheet-metal stamping."
        />
        <Accordion type="multiple" className="mt-14 max-w-3xl border-t border-hairline">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`} className="border-hairline">
              <AccordionTrigger className="py-5 text-left text-base font-medium hover:no-underline">
                <span>
                  <span className="mr-3 font-mono text-[11px] uppercase tracking-[0.12em] text-brand">{f.group}</span>
                  {f.q}
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-[15px] leading-relaxed text-steel">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  )

  return snapshot ? <div data-hq-content-version={snapshot.version}>{body}</div> : body
}
