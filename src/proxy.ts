import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Next.js 16 renamed the middleware convention to proxy.
// Security headers are set in next.config.ts, so this only handles HTTPS.
export function proxy(request: NextRequest) {
  if (
    process.env.NODE_ENV === 'production' &&
    request.headers.get('x-forwarded-proto') !== 'https'
  ) {
    const host = request.headers.get('host');
    if (host) {
      return NextResponse.redirect(
        `https://${host}${request.nextUrl.pathname}`,
        301
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
