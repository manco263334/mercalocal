import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
    const token = request.cookies.get('session-token')?.value;
    const publicPaths = ['/', '/registro', '/ingresar'];

    if (publicPaths.includes(request.nextUrl.pathname)) return NextResponse.next();

    if (!token) return NextResponse.redirect(new URL('/ingresar', request.url));

    return NextResponse.next();
}

export const config = { matcher: ['/((?!api|_next/static|.*\\.png$).*)'] };