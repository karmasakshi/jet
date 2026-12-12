import { EnvironmentProviders, importProvidersFrom } from '@angular/core';
import { DEFAULT_LANGUAGE_OPTION } from '@jet/constants/default-language-option.constant';
import { LANGUAGE_OPTIONS } from '@jet/constants/language-options.constant';
import { TranslocoTestingModule } from '@jsverse/transloco';

const testProviders: EnvironmentProviders[] = [
  importProvidersFrom(
    TranslocoTestingModule.forRoot({
      langs: { [DEFAULT_LANGUAGE_OPTION.value]: {} },
      translocoConfig: {
        availableLangs: LANGUAGE_OPTIONS.map((i) => i.value),
        defaultLang: DEFAULT_LANGUAGE_OPTION.value,
      },
    }),
  ),
];

export default testProviders;
