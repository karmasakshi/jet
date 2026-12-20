import { EnvironmentProviders, importProvidersFrom } from '@angular/core';
import { DEFAULT_LANGUAGE_OPTION } from '@jet/constants/default-language-option.constant';
import { TranslocoTestingModule } from '@jsverse/transloco';

const testProviders: EnvironmentProviders[] = [
  importProvidersFrom(
    TranslocoTestingModule.forRoot({
      langs: { [DEFAULT_LANGUAGE_OPTION.value]: {} },
      translocoConfig: { defaultLang: DEFAULT_LANGUAGE_OPTION.value },
    }),
  ),
];

export default testProviders;
