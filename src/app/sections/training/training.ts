import { Component, input } from '@angular/core';

@Component({
  selector: 'af-training',
  imports: [],
  templateUrl: './training.html',
})
export class Training {
  data = input.required<any>();
}
