import { auth } from "@/auth"
import { NextResponse } from "next/server"

// NextAuth v5 beta middleware wrapper
export default auth((req) => {
    const isLoggedIn = !!req.auth
    const isOnDashboard = req.nextUrl.pathname.startsWith('/dashboard')
    const isOnGenerate = req.nextUrl.pathname.startsWith('/generate')
    const isOnPremium = req.nextUrl.pathname.startsWith('/premium')
    const isOnAdmin = req.nextUrl.pathname.startsWith('/admin')
    const isOnAuth = req.nextUrl.pathname.startsWith('/login')

    if (isOnDashboard || isOnGenerate || isOnPremium || isOnAdmin) {
        if (!isLoggedIn) {
            return NextResponse.redirect(new URL('/login', req.nextUrl))
        }

        // Admin check
        if (isOnAdmin && req.auth?.user?.role !== 'ADMIN') {
            return NextResponse.redirect(new URL('/dashboard', req.nextUrl))
        }
    }

    if (isOnAuth && isLoggedIn) {
        return NextResponse.redirect(new URL('/dashboard', req.nextUrl))
    }
})

// Optionally, don't invoke Middleware on some paths
export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
