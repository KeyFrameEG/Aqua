import { Component, input } from '@angular/core';

@Component({
  selector: 'af-reviews',
  imports: [],
  templateUrl: './reviews.html',
})
export class Reviews {
  data = input.required<any>();
  stars(n: number) { return Array.from({ length: n }); }
}
