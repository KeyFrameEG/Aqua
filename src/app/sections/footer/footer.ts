import { Component, input, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Social } from '../social/social';
import { ContentService } from '../../core/content.service';

@Component({
  selector: 'af-footer',
  imports: [Social, RouterLink],
  templateUrl: './footer.html',
})
export class Footer {
  data = input.required<any>();
  private content = inject(ContentService);
  site = computed(() => this.content.data()!.site);
  ui = computed(() => this.content.data()!.ui);
  wa(e: Event) { e.preventDefault(); this.content.openWhatsApp(); }
}
