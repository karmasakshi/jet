import { Routes } from '@angular/router';
import { hasEmailGuard } from '@jet/guards/has-email/has-email.guard';
import { hasUnsavedChangesGuard } from '@jet/guards/has-unsaved-changes/has-unsaved-changes.guard';
import { isSignedInGuard } from '@jet/guards/is-signed-in/is-signed-in.guard';
import { isSignedOutGuard } from '@jet/guards/is-signed-out/is-signed-out.guard';
import { ProfileService } from '@jet/services/profile/profile.service';
import { marker } from '@jsverse/transloco-keys-manager/marker';

export const lazyRoutes: Routes = [
  {
    data: {
      case: 'email-verification-pending',
      pageMetadata: { noIndex: true },
      titleKey: marker('message-page.page-metadata.title'),
    },
    loadComponent: async () =>
      (await import('@jet/components/message-page/message-page.component')).MessagePageComponent,
    path: 'email-verification-pending',
  },
  {
    canActivate: [isSignedInGuard],
    canDeactivate: [hasUnsavedChangesGuard],
    data: { pageMetadata: { noIndex: true }, titleKey: marker('profile-page.page-metadata.title') },
    loadComponent: async () =>
      (await import('@jet/components/profile-page/profile-page.component')).ProfilePageComponent,
    path: 'profile',
    providers: [ProfileService],
  },
  {
    canActivate: [isSignedOutGuard],
    canDeactivate: [hasUnsavedChangesGuard],
    data: {
      pageMetadata: { noIndex: true },
      titleKey: marker('reset-password-page.page-metadata.title'),
    },
    loadComponent: async () =>
      (await import('@jet/components/reset-password-page/reset-password-page.component'))
        .ResetPasswordPageComponent,
    path: 'reset-password',
  },
  {
    data: {
      case: 'reset-password-email-sent',
      pageMetadata: { noIndex: true },
      titleKey: marker('message-page.page-metadata.title'),
    },
    loadComponent: async () =>
      (await import('@jet/components/message-page/message-page.component')).MessagePageComponent,
    path: 'reset-password-email-sent',
  },
  {
    data: { titleKey: marker('settings-page.page-metadata.title') },
    loadComponent: async () =>
      (await import('@jet/components/settings-page/settings-page.component')).SettingsPageComponent,
    path: 'settings',
  },
  {
    data: { pageMetadata: { noIndex: true }, titleKey: marker('sign-in-page.page-metadata.title') },
    loadComponent: async () =>
      (await import('@jet/components/sign-in-page/sign-in-page.component')).SignInPageComponent,
    path: 'sign-in',
  },
  {
    data: {
      case: 'sign-in-link-sent',
      pageMetadata: { noIndex: true },
      titleKey: marker('message-page.page-metadata.title'),
    },
    loadComponent: async () =>
      (await import('@jet/components/message-page/message-page.component')).MessagePageComponent,
    path: 'sign-in-link-sent',
  },
  {
    canActivate: [isSignedInGuard],
    data: {
      pageMetadata: { noIndex: true },
      titleKey: marker('sign-out-page.page-metadata.title'),
    },
    loadComponent: async () =>
      (await import('@jet/components/sign-out-page/sign-out-page.component')).SignOutPageComponent,
    path: 'sign-out',
  },
  {
    canActivate: [isSignedOutGuard],
    canDeactivate: [hasUnsavedChangesGuard],
    data: { pageMetadata: { noIndex: true }, titleKey: marker('sign-up-page.page-metadata.title') },
    loadComponent: async () =>
      (await import('@jet/components/sign-up-page/sign-up-page.component')).SignUpPageComponent,
    path: 'sign-up',
  },
  {
    canActivate: [isSignedInGuard, hasEmailGuard],
    canDeactivate: [hasUnsavedChangesGuard],
    data: {
      pageMetadata: { noIndex: true },
      titleKey: marker('update-password-page.page-metadata.title'),
    },
    loadComponent: async () =>
      (await import('@jet/components/update-password-page/update-password-page.component'))
        .UpdatePasswordPageComponent,
    path: 'update-password',
  },
];
