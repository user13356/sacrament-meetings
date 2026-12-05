
// proxy.ts (project root)

import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

export default NextAuth(authConfig).auth((req) => {
  const isLoggedIn = !!req.auth?.user;
  const isAdmin = req.auth?.user?.role === 'admin';

  const pathname = req.nextUrl.pathname;

  const isAdminRoute = pathname.startsWith('/admin');
  const isLoginRoute = pathname === '/login';

  // Require login and administrator permissions
  if (isAdminRoute) {
    if (!isLoggedIn) {
      return Response.redirect(
        new URL('/login', req.nextUrl)
      );
    }

    if (!isAdmin) {
      return Response.redirect(
        new URL('/meetings', req.nextUrl)
      );
    }
  }

  // Redirect authenticated users away from login
  if (isLoginRoute && isLoggedIn) {
    return Response.redirect(
      new URL(
        isAdmin ? '/admin/meetings' : '/meetings',
        req.nextUrl
      )
    );
  }

  return;
});

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|.*\\.png$).*)',
  ],
};
