import { Component, inject } from '@angular/core';
import { ContentService } from '../../core/content.service';
import { Hero } from '../../sections/hero/hero';
import { Choose } from '../../sections/choose/choose';
import { OpenWater } from '../../sections/open-water/open-water';
import { Training } from '../../sections/training/training';
import { Experiences } from '../../sections/experiences/experiences';
import { Gallery } from '../../sections/gallery/gallery';
import { Why } from '../../sections/why/why';
import { Packages } from '../../sections/packages/packages';
import { Reviews } from '../../sections/reviews/reviews';
import { Faq } from '../../sections/faq/faq';
import { Contact } from '../../sections/contact/contact';

@Component({
  selector: 'af-home',
  imports: [Hero, Choose, OpenWater, Training, Experiences, Gallery, Why, Packages, Reviews, Faq, Contact],
  templateUrl: './home.html',
})
export class Home {
  protected readonly content = inject(ContentService);
}
