/* Textos traduzidos para os scripts do navegador (vêm do JSON #i18n da página). */
let cache: Record<string, string> | null = null;
export function tc(key: string, vars: Record<string, string | number> = {}): string {
  if (!cache) {
    try { cache = JSON.parse(document.getElementById('i18n')?.textContent || '{}'); } catch { cache = {}; }
  }
  let s = cache![key] ?? key;
  for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
  return s;
}
