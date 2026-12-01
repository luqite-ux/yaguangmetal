import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { company, navLinks } from '@/lib/site'
import { series } from '@/lib/products'

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-white pb-6 pt-16">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Yaguang Metal — Home">
              <img
                src="/images/brand/yaguang-logo.svg"
                alt="Yaguang Metal logo"
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-auto object-contain"
              />
              <span className="text-base font-semibold leading-tight">
                Jiangsu Yaguang
                <br />
                Metal Products Co., Ltd.
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-steel">
              OEM precision sheet-metal stamping and appliance hardware since 1988, supplying refrigerator and
              air-conditioner platforms from Taizhou, Jiangsu.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks
                .filter((l) => l.href !== '/')
                .map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-ink transition-colors hover:text-brand">
                      {l.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">Product series</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {series.map((s) => (
                <li key={s.id}>
                  <Link href={`/products?series=${s.id}`} className="text-ink transition-colors hover:text-brand">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <address className="not-italic">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                <a href={`mailto:${company.email}`} className="hover:text-brand">
                  {company.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                <a href={company.phoneHref} className="font-mono hover:text-brand">
                  {company.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                <span className="leading-relaxed text-steel">{company.address}</span>
              </li>
            </ul>
          </address>
        </div>

        <div className="mt-14 border-t border-hairline pt-6 text-xs text-steel">
          <p>{company.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
