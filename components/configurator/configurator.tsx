'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useState } from 'react'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'
import { Slider } from '@/components/ui/slider'
import { cn } from '@/lib/utils'
import {
  buildInquiryText,
  finishes,
  getPart,
  MAX_GAUGE,
  MIN_GAUGE,
  MOQ,
  parts,
  pressFitment,
  steps,
  type FinishId,
  type PartId,
} from '@/lib/configurator'
import { useQuote } from '@/components/quote/quote-provider'
import { BlueprintPreview } from './blueprint-preview'
import type { SeekCommand } from './stamping-scene'

const StampingScene = dynamic(() => import('./stamping-scene').then((m) => m.StampingScene), { ssr: false })

type Mode = 'checking' | 'loading' | 'ready' | 'fallback'

export function Configurator() {
  const { setPrefill } = useQuote()
  const [partId, setPartId] = useState<PartId>('ac-base')
  const [finishId, setFinishId] = useState<FinishId>('gloss-white')
  const [gauge, setGauge] = useState(1.0)
  const [step, setStep] = useState(1)
  const [playing, setPlaying] = useState(true)
  const [seek, setSeek] = useState<SeekCommand>({ p: 0, instant: true, nonce: 0 })
  const [mode, setMode] = useState<Mode>('checking')
  const [reducedMotion, setReducedMotion] = useState(false)

  const part = getPart(partId)
  const fit = pressFitment(gauge)

  const [looping, setLooping] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    setMode(mq.matches ? 'fallback' : 'loading')
    setPlaying(!mq.matches)
    setLooping(!mq.matches)
  }, [])

  const goToStep = useCallback((n: number) => {
    setLooping(false)
    setPlaying(false)
    setStep(n)
    setSeek((s) => ({ p: n, instant: false, nonce: s.nonce + 1 }))
  }, [])

  const replay = () => {
    if (mode === 'fallback') {
      setStep(1)
      return
    }
    setStep(1)
    setLooping(true)
    setPlaying(true)
    setSeek((s) => ({ p: 0, instant: true, nonce: s.nonce + 1 }))
  }

  const selectFinish = (id: FinishId) => {
    setFinishId(id)
    if (mode !== 'fallback') goToStep(4)
  }

  const handleDone = useCallback(() => {
    setPlaying(false)
    setSeek((s) => ({ p: 4, instant: false, nonce: s.nonce + 1 }))
  }, [])

  useEffect(() => {
    if (!looping || playing || mode !== 'ready' || step !== 4) return
    const timer = window.setTimeout(() => {
      setStep(1)
      setPlaying(true)
      setSeek((s) => ({ p: 0, instant: true, nonce: s.nonce + 1 }))
    }, 1500)
    return () => window.clearTimeout(timer)
  }, [looping, playing, mode, step])

  const inquire = () => {
    setPrefill(buildInquiryText(partId, gauge, finishId))
    document.getElementById('rfq-form')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
  }

  const enable3d = () => {
    setReducedMotion(false)
    setMode('loading')
    setPlaying(true)
    setSeek((s) => ({ p: 0, instant: true, nonce: s.nonce + 1 }))
  }

  const activeStep = steps[step - 1]
  const showBlueprint = mode !== 'ready'
  const finishLabel = finishes.find((f) => f.id === finishId)!.label

  return (
    <section
      id="configurator-3d"
      data-3d-mode={mode}
      data-3d-step={step}
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      aria-labelledby="configurator-title"
      className="border-b border-hairline bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">Core technology · Interactive</p>
            <h2 id="configurator-title" className="mt-4 max-w-3xl text-balance text-4xl font-semibold leading-[1.06] tracking-tight lg:text-5xl">
              Watch a part progress from coil to coated assembly.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-steel">
            Choose a real Yaguang profile, finish and sheet gauge. The press fitment updates with your thickness, then
            send the configuration straight into an inquiry.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
          <div>
            <div className="relative h-[360px] sm:h-[460px] lg:h-[560px]">
              <div className="stage-mask absolute inset-0">
                {mode !== 'fallback' && mode !== 'checking' && (
                  <StampingScene
                    part={part}
                    gauge={gauge}
                    finish={finishId}
                    playing={playing}
                    seek={seek}
                    onStep={setStep}
                    onDone={handleDone}
                    onReady={() => setMode('ready')}
                    onUnavailable={() => setMode('fallback')}
                  />
                )}
                <div
                  className={cn(
                    'absolute inset-0 bg-white px-4 pb-4 pt-14 transition-opacity duration-500 sm:px-8 sm:pb-6 sm:pt-16',
                    showBlueprint ? 'opacity-100' : 'pointer-events-none opacity-0',
                  )}
                >
                  <BlueprintPreview part={part} gauge={gauge} label={mode === 'loading' ? 'Initializing 3D preview' : 'Plan view'} />
                </div>
              </div>

              <div className="pointer-events-none absolute left-0 top-0 max-w-[75%]">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">
                  Step {String(step).padStart(2, '0')} / 04
                </p>
                <p className="mt-1.5 text-lg font-semibold leading-tight tracking-tight sm:text-xl">{activeStep.title}</p>
                <p className="mt-1 hidden text-sm text-steel sm:block">{activeStep.note}</p>
              </div>

              {mode === 'fallback' && (
                <div className="absolute bottom-0 left-0 flex max-w-[80%] flex-wrap items-center gap-x-3 gap-y-1 text-xs text-steel">
                  <span>Static preview shown{reducedMotion ? ' (reduced motion is on)' : ' (WebGL is unavailable)'}.</span>
                  {reducedMotion && (
                    <button type="button" onClick={enable3d} className="font-medium text-brand underline-offset-4 hover:underline">
                      Load 3D preview
                    </button>
                  )}
                </div>
              )}
              {mode === 'ready' && (
                <p className="pointer-events-none absolute bottom-0 right-0 hidden font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400 sm:block">
                  Drag to orbit
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-stretch">
              <ol className="grid flex-1 grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4" aria-label="Progressive stamping steps">
                {steps.map((s) => {
                  const state = s.id < step ? 'done' : s.id === step ? 'active' : 'todo'
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => goToStep(s.id)}
                        aria-current={state === 'active' ? 'step' : undefined}
                        className="group w-full text-left"
                      >
                        <span className="block h-0.5 w-full bg-hairline">
                          <span
                            className={cn(
                              'block h-full bg-brand transition-all duration-500',
                              state === 'todo' ? 'w-0' : 'w-full',
                            )}
                          />
                        </span>
                        <span className="mt-3 flex items-center gap-2 font-mono text-xs">
                          {state === 'done' ? (
                            <Check className="size-3.5 text-brand" aria-hidden />
                          ) : (
                            <span className={cn(state === 'active' ? 'text-brand' : 'text-slate-400')}>
                              {String(s.id).padStart(2, '0')}
                            </span>
                          )}
                          <span className={cn('uppercase tracking-[0.1em]', state === 'todo' ? 'text-slate-400' : 'text-ink')}>
                            {s.short}
                          </span>
                        </span>
                        <span className="mt-1 hidden text-xs leading-snug text-steel group-hover:text-ink lg:block">
                          {s.title}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>
              <button
                type="button"
                onClick={replay}
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-hairline px-5 text-sm font-medium transition-colors hover:border-ink"
              >
                <RotateCcw className="size-4" aria-hidden />
                Replay
              </button>
            </div>
          </div>

          <aside aria-label="Configuration controls" className="space-y-9 lg:border-l lg:border-hairline lg:pl-12">
            <fieldset>
              <legend className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">1 · Part series / profile</legend>
              <div role="radiogroup" className="mt-3 divide-y divide-hairline border-y border-hairline">
                {parts.map((p) => {
                  const selected = p.id === partId
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setPartId(p.id)}
                      className="flex w-full items-center justify-between gap-3 py-3 text-left"
                    >
                      <span>
                        <span className={cn('block text-sm font-medium', selected ? 'text-ink' : 'text-steel')}>{p.name}</span>
                        <span className="mt-0.5 block font-mono text-xs text-steel">
                          {p.length} x {p.width} x {p.height} mm
                        </span>
                      </span>
                      <span
                        className={cn(
                          'grid size-4 shrink-0 place-items-center rounded-full border',
                          selected ? 'border-brand' : 'border-slate-300',
                        )}
                        aria-hidden
                      >
                        {selected && <span className="size-2 rounded-full bg-brand" />}
                      </span>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">2 · Finish</legend>
              <div role="radiogroup" className="mt-3 grid grid-cols-2 gap-2">
                {finishes.map((f) => {
                  const selected = f.id === finishId
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => selectFinish(f.id)}
                      className={cn(
                        'flex items-center gap-2.5 rounded-md border px-3 py-2.5 text-left text-xs leading-tight transition-colors',
                        selected ? 'border-ink' : 'border-hairline hover:border-slate-400',
                      )}
                    >
                      <span className="size-5 shrink-0 rounded-full border border-slate-300" style={{ background: f.swatch }} aria-hidden />
                      {f.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="gauge-slider" className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">
                  3 · Sheet gauge
                </label>
                <output htmlFor="gauge-slider" className="font-mono text-lg font-medium">
                  {gauge.toFixed(1)} mm
                </output>
              </div>
              <Slider
                id="gauge-slider"
                aria-label="Sheet gauge thickness in millimetres"
                className="mt-4"
                min={MIN_GAUGE}
                max={MAX_GAUGE}
                step={0.1}
                value={[gauge]}
                onValueChange={([v]) => setGauge(Math.round(v * 10) / 10)}
              />
              <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-400">
                <span>0.3 mm</span>
                <span>2.0 mm</span>
              </div>
            </div>

            <dl className="space-y-2.5 border-t border-hairline pt-6 font-mono text-[13px]" aria-live="polite">
              <div className="flex justify-between gap-4">
                <dt className="text-steel">Press fitment</dt>
                <dd className="text-right font-medium text-ink">{fit.line}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-steel">Tolerance</dt>
                <dd className="text-right">{fit.tolerance}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-steel">MOQ</dt>
                <dd className="text-right">{MOQ}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-steel">Finish</dt>
                <dd className="text-right">{finishLabel}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-steel">Part weight</dt>
                <dd className="text-right">{part.weight}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={inquire}
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
            >
              Inquire with Current Configuration
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </button>
          </aside>
        </div>
      </div>
    </section>
  )
}
