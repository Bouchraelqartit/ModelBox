import { Routes } from '@angular/router';
import { Catalogue } from './pages/catalogue/catalogue';
import { ModelDetail } from './pages/model-detail/model-detail';
import { Comparison } from './pages/comparison/comparison';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'models', pathMatch: 'full' },
  { path: 'models', component: Catalogue },
  { path: 'models/:id', component: ModelDetail },
  { path: 'compare', component: Comparison },
  { path: '**', component: NotFound },
];
