import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ThankYou } from './pages/thank-you/thank-you';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'thank-you', component: ThankYou },
  { path: '**', redirectTo: '' },
];
