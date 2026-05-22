import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  locales: ["en", "ar"],
  defaultLocale: "en",
  localePrefix: "always", // always show /en or /ar prefix
});

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
