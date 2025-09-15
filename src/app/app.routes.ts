import { Routes } from '@angular/router';
import { Home } from "../app/pages/home/home";
import { About } from "../app/pages/about/about";
import { Contact } from "../app/pages/contact/contact";

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
];