import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  {
    path: 'home',
    loadComponent: () => import('./homepage/homepage').then(m => m.HomepageComponent)
  },

  {
    path: 'destinations',
    loadComponent: () => import('./destinations/destination').then(m => m.DestinationComponent)
  },

  {
    path: 'booking',
    loadComponent: () => import('./booking/booking').then(m => m.BookingComponent)
  },

  {
    path: 'contact',
    loadComponent: () => import('./contact/contact').then(m => m.ContactComponent)
  },

  { path: '**', redirectTo: 'home' }
];
