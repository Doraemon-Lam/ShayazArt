/**
 * Path utility — handles the base path for GitHub Pages subdirectory deployment.
 * Usage: import { p } from '@utils/path';
 *        <a href={p('/gallery')}>Gallery</a>
 */

const BASE = '/ShayazArt';

export function p(path: string): string {
  if (path.startsWith('http') || path.startsWith('#')) return path;
  if (path === '/') return BASE || '/';
  return `${BASE}${path}`;
}

/** Get the language switch path */
export function langSwitchPath(currentPath: string, fromLang: 'en' | 'zh'): string {
  // Remove base prefix for computation
  const stripped = currentPath.replace(/^\/ShayazArt/, '') || '/';
  
  if (fromLang === 'zh') {
    // Switch to English: remove /zh prefix
    const enPath = stripped.replace(/^\/zh/, '') || '/';
    return p(enPath);
  } else {
    // Switch to Chinese: add /zh prefix
    return p(`/zh${stripped === '/' ? '' : stripped}`);
  }
}
