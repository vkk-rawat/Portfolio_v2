// Umami's script URL. There is deliberately no default host, so the site never
// loads a script from a domain you don't control: the root layout adds Umami
// only when both UMAMI_DOMAIN and UMAMI_SITE_ID are set.
export const UMAMI_SRC = process.env.UMAMI_DOMAIN || "";
