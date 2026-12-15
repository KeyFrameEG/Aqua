import { Component, ElementRef, afterNextRender, computed, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../core/content.service';

@Component({
  selector: 'af-thank-you',
  imports: [RouterLink],
  templateUrl: './thank-you.html',
})
export class ThankYou {
  private content = inject(ContentService);
  t = computed(() => this.content.data()!.thankYou);
  private heading = viewChild<ElementRef<HTMLElement>>('heading');

  constructor() {
    // Move focus to the confirmation so screen readers announce it after the redirect.
    afterNextRender(() => this.heading()?.nativeElement.focus({ preventScroll: true }));
  }
}
