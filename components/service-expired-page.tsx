export function ServiceExpiredPage({ locale = 'en' }: { locale?: string }) {
  const zh = locale.toLowerCase().startsWith('zh')
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 text-ink">
      <section className="w-full max-w-xl rounded-xl border border-hairline bg-white p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">Service Notice</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink">
          {zh ? '您的网站服务已到期' : 'Website Service Has Expired'}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-steel">
          {zh
            ? '如需恢复访问，请联系客服人员办理续费。'
            : 'Please contact your service representative to renew and restore access.'}
        </p>
        <a
          className="mt-8 inline-flex rounded-full border border-ink px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-white"
          href="/admin/login"
        >
          {zh ? '管理员登录' : 'Administrator Login'}
        </a>
      </section>
    </main>
  )
}
