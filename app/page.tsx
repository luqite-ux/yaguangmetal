import { HeroCarousel } from '@/components/home/hero-carousel'
import { Configurator } from '@/components/configurator/configurator'
import {
  CapabilityBand,
  CasesPreview,
  CertificatesBand,
  SeriesShowcase,
  StatsBand,
  ToolingMetrologyBand,
  WorkflowFaqBand,
} from '@/components/home/home-sections'

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <Configurator />
      <StatsBand />
      <SeriesShowcase />
      <ToolingMetrologyBand />
      <CapabilityBand />
      <CasesPreview />
      <CertificatesBand />
      <WorkflowFaqBand />
    </>
  )
}
