import { Component, computed, inject, input } from '@angular/core';
import { ContentService } from '../../core/content.service';

@Component({
  selector: 'af-social',
  templateUrl: './social.html',
})
export class Social {
  /** 'top' = compact (top bar), 'footer' = larger outlined buttons */
  variant = input<'top' | 'footer'>('footer');
  private content = inject(ContentService);
  items = computed(() => this.content.data()?.site.social ?? []);

  onClick(ev: Event, url: string) {
    if (!url) { ev.preventDefault(); }
  }
}
