import { Component, input } from '@angular/core';

@Component({
  selector: 'af-choose',
  imports: [],
  templateUrl: './choose.html',
})
export class Choose {
  data = input.required<any>();
}
