import { Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'akm-theme';

/**
 * Light / dark theme for the public site.
 *
 * The theme lives on <html data-theme="…">, and styles.scss swaps the design
 * tokens under :root[data-theme='dark']. A small script in index.html applies
 * the saved (or system) theme before Angular boots, so there is no flash.
 *
 * The admin area is not themed: AdminLayout calls `suspend()` and the
 * attribute is removed while it is open.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<Theme>(this.initialTheme());

  private readonly media =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)')
      : null;

  constructor() {
    // Follow the OS setting until the visitor picks a theme themselves.
    this.media?.addEventListener('change', (e) => {
      if (!this.savedTheme()) {
        this.theme.set(e.matches ? 'dark' : 'light');
        this.apply();
      }
    });
  }

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable — theme still applies for this visit */
    }
    this.apply(true);
  }

  /** Put the current theme on <html>. Called by the public layout. */
  apply(animate = false): void {
    const root = document.documentElement;
    if (animate) {
      root.classList.add('akm-theme-switching');
      window.setTimeout(() => root.classList.remove('akm-theme-switching'), 350);
    }
    root.setAttribute('data-theme', this.theme());
  }

  /** Remove theming (used by the admin area). */
  suspend(): void {
    document.documentElement.removeAttribute('data-theme');
  }

  private savedTheme(): Theme | null {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      return v === 'dark' || v === 'light' ? v : null;
    } catch {
      return null;
    }
  }

  private initialTheme(): Theme {
    const saved = this.savedTheme();
    if (saved) return saved;
    return typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }
}
