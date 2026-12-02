import { Routes } from '@angular/router';
import { HomePageComponent } from '@jet/components/home-page/home-page.component';
import { marker } from '@jsverse/transloco-keys-manager/marker';

export const routes: Routes = [
  {
    component: HomePageComponent,
    data: {
      descriptionKey: marker('home-page.page-metadata.description'),
      titleKey: marker('home-page.page-metadata.title'),
    },
    path: '',
  },
  { loadChildren: async () => (await import('./lazy.routes')).lazyRoutes, path: '' },
  {
    data: { pageMetadata: { noIndex: true }, titleKey: marker('message-page.page-metadata.title') },
    loadComponent: async () =>
      (await import('@jet/components/message-page/message-page.component')).MessagePageComponent,
    path: '**',
  },
];
