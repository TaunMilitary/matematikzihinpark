/**
 * Resolves backend API URLs so the app works seamlessly both in web/PWA mode
 * (relative `/api/...`) and inside a packaged Capacitor Android APK
 * (configured via `VITE_API_BASE_URL`).
 */
export function apiUrl(path: string): string {
  const rawBase = import.meta.env.VITE_API_BASE_URL;
  const base = typeof rawBase === 'string' ? rawBase.trim().replace(/\/+$/, '') : '';
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return base ? `${base}${cleanPath}` : cleanPath;
}
