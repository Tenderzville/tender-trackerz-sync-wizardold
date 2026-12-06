# Architecture Decisions

- Paystack settlement stays server-verified through shared validation used by the callback and its tests, so URL parameters cannot mark an ad paid.
- The service worker caches only same-origin public static assets; it must never cache authenticated or dynamic API responses, preventing cross-account data exposure.