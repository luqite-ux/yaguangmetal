import type { Metadata } from 'next'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { SectionHeading } from '@/components/site/section-heading'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers on MOQ, tolerances, materials, finishes, inspection and quoting for OEM sheet-metal stamping.',
}

const faqs = [
  {
    q: 'What is your minimum order quantity?',
    a: 'Our standard MOQ is 500 pcs per part number. Tooling is quoted separately for new parts.',
  },
  {
    q: 'What tolerances can you hold?',
    a: 'Typical dimensional tolerance is ±0.2–0.3 mm, depending on part geometry and sheet gauge. Tighter requirements, such as ±0.2 mm on condenser tube-sheet end plates, are reviewed against your drawing.',
  },
  {
    q: 'Which materials and sheet thicknesses do you process?',
    a: 'Galvanized and cold-rolled steel, plus aluminum alloy. Sheet gauge in the configurator ranges from 0.3 mm to 2.0 mm; tubular furniture frames use 1.2–2.0 mm tube.',
  },
  {
    q: 'Which press capacity will my part need?',
    a: 'Thin gauges and shallow forms run on our 200T–315T high-speed lines. Thicker gauges and deep-draw parts run on 400T–630T lines. The 3D configurator shows the likely fit for your selection.',
  },
  {
    q: 'What finishes are available?',
    a: 'Galvanized steel, high-gloss white powder coat, matte black powder coat and brushed aluminum. Powder coating is done in our own workshop.',
  },
  {
    q: 'How do you verify quality?',
    a: 'We apply order-based technical inspection and outgoing quality verification under our ISO 9001 system, with first-article checks and salt-spray testing for coated parts.',
  },
  {
    q: 'Can you work from my drawings or samples?',
    a: 'Yes. Send 2D/3D drawings or a sample through the inquiry form and our engineers will review manufacturability and respond with a quotation.',
  },
  {
    q: 'How do I request a quotation?',
    a: 'Use the Request Quote form, or add models to the quote basket on the products page. Include quantities, drawing notes and your target finish. You can also email info@yaguangmetal.com.',
  },
]

export default function FaqPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="FAQ"
          title="Procurement questions, answered."
          description="Quick answers for buyers and sourcing engineers evaluating OEM stamping."
        />
        <Accordion type="single" collapsible className="mt-14 max-w-3xl border-t border-hairline">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`} className="border-hairline">
              <AccordionTrigger className="py-5 text-left text-base font-medium hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-[15px] leading-relaxed text-steel">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  )
}
