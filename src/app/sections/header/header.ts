import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Social } from '../social/social';
import { ContentService } from '../../core/content.service';

@Component({
  selector: 'af-header',
  imports: [Social, RouterLink],
  templateUrl: './header.html',
})
export class Header {
  private content = inject(ContentService);
  data = this.content.data;
  ui = computed(() => this.data()!.ui);
  lang = this.content.lang;
  setLang(l: string) { this.content.setLang(l); }
  available(l: string) { return this.content.isAvailable(l); }
  open = signal(false);
  wa(e: Event) { e.preventDefault(); this.content.openWhatsApp(); }
}
