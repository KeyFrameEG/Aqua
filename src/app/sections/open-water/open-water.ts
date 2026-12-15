import { Component, input } from '@angular/core';

@Component({
  selector: 'af-open-water',
  imports: [],
  templateUrl: './open-water.html',
})
export class OpenWater {
  data = input.required<any>();
}
