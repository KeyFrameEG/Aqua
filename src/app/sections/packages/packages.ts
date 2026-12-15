import { Component, input } from '@angular/core';

@Component({
  selector: 'af-packages',
  imports: [],
  templateUrl: './packages.html',
})
export class Packages {
  data = input.required<any>();
}
