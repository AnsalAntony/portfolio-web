import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Include the root "/" explicitly — the catch-all pattern alone does not
  // reliably match the index route, which left "/" (and the basePath root
  // "/portfolio") serving a 404 instead of redirecting to the default locale.
  matcher: ["/", "/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
