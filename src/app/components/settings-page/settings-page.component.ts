import { DatePipe } from '@angular/common';
import { Component, DOCUMENT, inject, Signal } from '@angular/core';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import {
  MatActionList,
  MatListItem,
  MatListItemIcon,
  MatListItemLine,
  MatListItemTitle,
} from '@angular/material/list';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { COLOR_SCHEME_OPTIONS } from '@jet/constants/color-scheme-options.constant';
import { LANGUAGE_OPTIONS } from '@jet/constants/language-options.constant';
import { AnalyticsEventDirective } from '@jet/directives/analytics-event/analytics-event.directive';
import { ColorSchemeOption } from '@jet/interfaces/color-scheme-option.interface';
import { LanguageOption } from '@jet/interfaces/language-option.interface';
import { Settings } from '@jet/interfaces/settings.interface';
import { AlertService } from '@jet/services/alert/alert.service';
import { LoggerService } from '@jet/services/logger/logger.service';
import { ProgressBarService } from '@jet/services/progress-bar/progress-bar.service';
import { ServiceWorkerService } from '@jet/services/service-worker/service-worker.service';
import { SettingsService } from '@jet/services/settings/settings.service';
import { SvgIconService } from '@jet/services/svg-icon/svg-icon.service';
import { WebStorageService } from '@jet/services/web-storage/web-storage.service';
import { autorenewFillIcon } from '@jet/svgs/autorenew-fill';
import { contrastFillIcon } from '@jet/svgs/contrast-fill';
import { darkModeFillIcon } from '@jet/svgs/dark_mode-fill';
import { imagesearchRollerFillIcon } from '@jet/svgs/imagesearch_roller-fill';
import { languageFillIcon } from '@jet/svgs/language-fill';
import { lightModeFillIcon } from '@jet/svgs/light_mode-fill';
import { refreshFillIcon } from '@jet/svgs/refresh-fill';
import { resetSettingsFillIcon } from '@jet/svgs/reset_settings-fill';
import { translateFillIcon } from '@jet/svgs/translate-fill';
import { translate, TranslocoModule } from '@jsverse/transloco';
import { PageComponent } from '../page/page.component';

@Component({
  imports: [
    AnalyticsEventDirective,
    DatePipe,
    MatActionList,
    MatCard,
    MatCardContent,
    MatIcon,
    MatListItem,
    MatListItemIcon,
    MatListItemLine,
    MatListItemTitle,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    PageComponent,
    TranslocoModule,
  ],
  selector: 'jet-settings-page',
  styles: ``,
  templateUrl: './settings-page.component.html',
})
export class SettingsPageComponent {
  readonly #document = inject(DOCUMENT);
  readonly #alertService = inject(AlertService);
  readonly #loggerService = inject(LoggerService);
  readonly #progressBarService = inject(ProgressBarService);
  readonly #serviceWorkerService = inject(ServiceWorkerService);
  readonly #settingsService = inject(SettingsService);
  readonly #svgIconService = inject(SvgIconService);
  readonly #webStorageService = inject(WebStorageService);

  protected readonly colorSchemeOptions: ColorSchemeOption[];
  protected readonly languageOptions: LanguageOption[];
  protected readonly lastUpdateCheckTimestamp: Signal<string>;
  protected readonly settings: Signal<Settings>;

  public constructor() {
    this.#svgIconService.addSvgIcons([
      autorenewFillIcon,
      contrastFillIcon,
      darkModeFillIcon,
      imagesearchRollerFillIcon,
      languageFillIcon,
      lightModeFillIcon,
      refreshFillIcon,
      resetSettingsFillIcon,
      translateFillIcon,
    ]);

    this.colorSchemeOptions = COLOR_SCHEME_OPTIONS;

    this.languageOptions = LANGUAGE_OPTIONS;

    this.lastUpdateCheckTimestamp = this.#serviceWorkerService.lastUpdateCheckTimestamp;

    this.settings = this.#settingsService.settings;

    this.#loggerService.logComponentInitialization('SettingsPageComponent');
  }

  protected async checkForUpdate(): Promise<void> {
    this.#progressBarService.showQueryProgressBar();

    this.#alertService.showAlert(translate('alerts.checking-for-updates'));

    try {
      const isUpdateFoundAndReady: boolean = await this.#serviceWorkerService.checkForUpdate();

      if (!isUpdateFoundAndReady) {
        this.#alertService.showAlert(translate('alerts.youre-on-the-latest-version'));
      }
    } catch (exception: unknown) {
      this.#loggerService.logException(exception);
      this.#alertService.showExceptionAlert(exception);
    } finally {
      this.#progressBarService.hideProgressBar();
    }
  }

  protected reload(): void {
    this.#document.location.reload();
  }

  protected resetSettings(): void {
    this.#webStorageService.clearLocalStorage();
    this.#webStorageService.clearSessionStorage();
    this.reload();
  }

  protected updateSettings(partialSettings: Partial<Settings>): void {
    this.#settingsService.updateSettings(partialSettings);
  }
}
