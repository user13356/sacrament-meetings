
import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },

  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;

      const isAdmin =
        auth?.user?.role === 'admin';

      const isAdminRoute =
        nextUrl.pathname.startsWith('/admin');

      const isDashboardRoute =
        nextUrl.pathname.startsWith('/dashboard');

      const isLoginRoute =
        nextUrl.pathname === '/login';

      // Only administrators can access admin routes
      if (isAdminRoute) {
        if (!isLoggedIn) return false;
        if (!isAdmin) {
          return Response.redirect(
            new URL('/unauthorized', nextUrl)
          );
        }

        return true;
      }

      // Protect dashboard routes
      if (isDashboardRoute) {
        return isLoggedIn;
      }

      // Redirect signed-in users away from login
      if (isLoggedIn && isLoginRoute) {
        return Response.redirect(
          new URL(
            isAdmin ? '/admin/meetings' : '/meetings',
            nextUrl
          )
        );
      }

      return true;
    },
  },

  providers: [],
} satisfies NextAuthConfig;
