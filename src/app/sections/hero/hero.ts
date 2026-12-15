import { Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { ContentService } from '../../core/content.service';

@Component({
  selector: 'af-hero',
  templateUrl: './hero.html',
})
export class Hero {
  private content = inject(ContentService);
  private destroyRef = inject(DestroyRef);

  data = this.content.data;
  ui = computed(() => this.data()!.ui);
  slides = computed<any[]>(() => this.data()!.hero.slides);
  index = signal(0);
  paused = signal(false);
  private reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  private touchX: number | null = null;

  constructor() {
    // (re)start the timer whenever the slide, the pause state or the language changes
    effect((onCleanup) => {
      this.index();
      const n = this.slides().length;
      if (this.paused() || this.reduced || n < 2) { return; }
      const t = setTimeout(() => this.go(this.index() + 1), this.data()!.hero.autoplayMs || 6500);
      onCleanup(() => clearTimeout(t));
    });
    const onVis = () => this.paused.set(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    this.destroyRef.onDestroy(() => document.removeEventListener('visibilitychange', onVis));
  }

  go(i: number) {
    const n = this.slides().length;
    if (n) { this.index.set(((i % n) + n) % n); }
  }
  wa(e: Event) { e.preventDefault(); this.content.openWhatsApp(); }

  swipeStart(e: TouchEvent) { this.touchX = e.changedTouches[0].clientX; }
  swipeEnd(e: TouchEvent) {
    if (this.touchX === null) { return; }
    const dx = e.changedTouches[0].clientX - this.touchX;
    this.touchX = null;
    if (Math.abs(dx) < 50) { return; }
    const rtl = document.documentElement.dir === 'rtl';
    this.go(this.index() + (dx < 0 ? 1 : -1) * (rtl ? -1 : 1));
  }
}
