import { Component, input } from '@angular/core';

@Component({
  selector: 'af-faq',
  templateUrl: './faq.html',
})
export class Faq {
  data = input.required<any>();
}
