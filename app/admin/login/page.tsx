import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Admin Login | Yaguang Metal',
  robots: { index: false, follow: false },
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams
  return (
    <main className="flex min-h-screen items-center justify-center bg-white p-6 text-ink">
      <form
        action="/api/auth/login"
        method="post"
        className="w-full max-w-md rounded-xl border border-hairline bg-white p-8 shadow-sm"
      >
        <Link href="/" className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
          Yaguang Metal
        </Link>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink">Customer administration</h1>
        <p className="mt-2 text-sm leading-6 text-steel">
          Sign in to manage products, articles, inquiries and site settings.
        </p>
        {error ? (
          <p role="alert" className="mt-5 border-l-2 border-brand bg-neutral-50 px-4 py-3 text-sm text-ink">
            {error}
          </p>
        ) : null}
        <label className="mt-6 block text-sm font-medium text-ink" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          className="mt-2 min-h-12 w-full rounded-md border border-neutral-300 bg-white px-3 text-ink"
        />
        <label className="mt-4 block text-sm font-medium text-ink" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="mt-2 min-h-12 w-full rounded-md border border-neutral-300 bg-white px-3 text-ink"
        />
        <button
          type="submit"
          className="mt-6 min-h-12 w-full rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Sign in
        </button>
      </form>
    </main>
  )
}
