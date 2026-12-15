import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { SiteContent } from './content.model';

const RTL_LANGS = ['ar'];

@Injectable({ providedIn: 'root' })
export class ContentService {
  private http = inject(HttpClient);

  readonly data = signal<SiteContent | null>(null);
  readonly error = signal<string | null>(null);
  readonly lang = signal<string>('en');
  readonly loading = computed(() => !this.data() && !this.error());

  constructor() {
    let saved = 'en';
    try { saved = localStorage.getItem('af-lang') || 'en'; } catch { /* ignore */ }
    this.load(saved === 'ar' ? 'ar' : 'en');
  }

  isAvailable(code: string): boolean {
    const list = this.data()?.site.available ?? ['en', 'ar'];
    return list.includes(code.toLowerCase());
  }

  setLang(code: string): void {
    code = code.toLowerCase();
    if (code === this.lang() || !this.isAvailable(code)) { return; }
    this.load(code);
  }

  private load(code: string): void {
    this.http.get<SiteContent>(`data/content.${code}.json`).subscribe({
      next: (d) => {
        this.data.set(d);
        this.error.set(null);
        this.lang.set(code);
        this.applyDocument(code, d.site.title);
        try { localStorage.setItem('af-lang', code); } catch { /* ignore */ }
      },
      error: () => {
        if (!this.data()) { this.error.set(`Could not load data/content.${code}.json`); }
      },
    });
  }

  private applyDocument(code: string, title: string): void {
    const html = document.documentElement;
    html.lang = code;
    html.dir = RTL_LANGS.includes(code) ? 'rtl' : 'ltr';
    document.title = title;
  }

  whatsappUrl(text?: string): string {
    const num = (this.data()?.site.whatsappNumber ?? '').replace(/\D/g, '');
    const base = num ? `https://wa.me/${num}` : 'https://wa.me/';
    return text ? `${base}?text=${encodeURIComponent(text)}` : base;
  }

  openWhatsApp(text?: string): void {
    window.open(this.whatsappUrl(text ?? this.data()?.ui['waAsk']), '_blank', 'noopener');
  }
}
