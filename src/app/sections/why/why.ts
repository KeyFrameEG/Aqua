import { Component, input } from '@angular/core';

@Component({
  selector: 'af-why',
  imports: [],
  templateUrl: './why.html',
})
export class Why {
  data = input.required<any>();
  pad(n: number) { return n < 10 ? '0' + n : '' + n; }
}
