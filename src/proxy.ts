import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// URL lama (/portfolio, /blog, ...) otomatis diarahkan ke /id atau /en.
export default createMiddleware(routing);

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
