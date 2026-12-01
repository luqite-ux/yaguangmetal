import { NextResponse, type NextRequest } from 'next/server'
import { SESSION_COOKIE } from '@/lib/admin-session'
import { isServiceGuardExcludedPath, isWebsiteServiceAvailable } from '@/lib/service-status'
import { PREVIEW_COOKIE, protectPreviewResponse } from '@/lib/site-content/preview-protection'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (!isServiceGuardExcludedPath(pathname)) {
    const available = await isWebsiteServiceAvailable(request)
    if (!available) {
      return NextResponse.rewrite(new URL('/service-expired', request.url))
    }
  }
  const isPublicAdmin = pathname.startsWith('/admin/login') || pathname.startsWith('/admin/logout')
  if (!isPublicAdmin && pathname.startsWith('/admin') && !request.cookies.get(SESSION_COOKIE)?.value) {
    const url = request.nextUrl.clone()
    url.pathname = '/admin/login'
    url.searchParams.set('reason', 'unauthorized')
    return NextResponse.redirect(url)
  }
  const response = NextResponse.next()
  const preview = Boolean(request.cookies.get(PREVIEW_COOKIE)?.value)
  protectPreviewResponse(response.headers, preview)
  return response
}

export const config = { matcher: ['/:path*'] }
