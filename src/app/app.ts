import { Component, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { ContentService } from './core/content.service';
import { Header } from './sections/header/header';
import { Footer } from './sections/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, RouterOutlet, Footer],
  templateUrl: './app.html',
})
export class App {
  protected readonly content = inject(ContentService);

  constructor() {
    // Router anchor scrolling uses window.scrollTo and ignores CSS scroll-padding-top,
    // so give it the same offset (the sticky navbar height) to keep sections from hiding under the navbar.
    inject(ViewportScroller).setOffset(() =>
      [0, parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0]);
  }
}
