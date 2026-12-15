import { Component, input } from '@angular/core';

@Component({
  selector: 'af-experiences',
  imports: [],
  templateUrl: './experiences.html',
})
export class Experiences {
  data = input.required<any>();
}
