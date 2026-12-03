import { Routes } from '@angular/router';
import { HomePageComponent } from '@jet/components/home-page/home-page.component';
import { marker } from '@jsverse/transloco-keys-manager/marker';

export const routes: Routes = [
  {
    component: HomePageComponent,
    data: {
      descriptionKey: marker('home-page.document-meta.description'),
      titleKey: marker('home-page.document-meta.title'),
      toolbarTitleKey: marker('home-page.toolbar-title'),
    },
    path: '',
  },
  { loadChildren: async () => (await import('./lazy.routes')).lazyRoutes, path: '' },
  {
    data: { documentMeta: { noIndex: true }, titleKey: marker('message-page.document-meta.title') },
    loadComponent: async () =>
      (await import('@jet/components/message-page/message-page.component')).MessagePageComponent,
    path: '**',
  },
];
