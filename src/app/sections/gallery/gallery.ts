import { Component, ElementRef, HostListener, computed, effect, inject, input, signal, viewChild } from '@angular/core';
import { ContentService } from '../../core/content.service';

@Component({
  selector: 'af-gallery',
  templateUrl: './gallery.html',
})
export class Gallery {
  data = input.required<any>();
  private content = inject(ContentService);
  ui = computed(() => this.content.data()!.ui);

  filter = signal<'all' | 'image' | 'video'>('all');
  openIndex = signal<number | null>(null);
  closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');
  private lastFocus: HTMLElement | null = null;

  filterKeys = computed(() => Object.keys(this.data().filters));
  items = computed<any[]>(() => {
    const f = this.filter();
    const all: any[] = this.data().items ?? [];
    return f === 'all' ? all : all.filter((i) => i.type === f);
  });
  current = computed(() => {
    const i = this.openIndex();
    return i === null ? null : (this.items()[i] ?? null);
  });

  constructor() {
    effect(() => {
      const isOpen = this.current() !== null;
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (isOpen) { setTimeout(() => this.closeBtn()?.nativeElement.focus()); }
    });
  }

  setFilter(f: string) { this.filter.set(f as 'all' | 'image' | 'video'); this.close(); }

  open(i: number, ev?: Event) {
    this.lastFocus = (ev?.currentTarget as HTMLElement) ?? null;
    this.openIndex.set(i);
  }
  close() {
    if (this.openIndex() === null) { return; }
    this.openIndex.set(null);
    this.lastFocus?.focus();
  }
  step(d: number) {
    const n = this.items().length;
    const i = this.openIndex();
    if (!n || i === null) { return; }
    this.openIndex.set((i + d + n) % n);
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    if (this.openIndex() === null) { return; }
    const rtl = document.documentElement.dir === 'rtl';
    if (e.key === 'Escape') { this.close(); }
    else if (e.key === 'ArrowRight') { this.step(rtl ? -1 : 1); }
    else if (e.key === 'ArrowLeft') { this.step(rtl ? 1 : -1); }
    else if (e.key === 'Tab') { e.preventDefault(); this.closeBtn()?.nativeElement.focus(); }
  }
}
