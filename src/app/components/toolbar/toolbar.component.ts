import { Component, inject, input, output, Signal } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatToolbar } from '@angular/material/toolbar';
import { MatTooltip } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { AnalyticsEventDirective } from '@jet/directives/analytics-event/analytics-event.directive';
import { ProgressBarConfiguration } from '@jet/interfaces/progress-bar-configuration.interface';
import { LoggerService } from '@jet/services/logger/logger.service';
import { ProgressBarService } from '@jet/services/progress-bar/progress-bar.service';
import { SvgIconService } from '@jet/services/svg-icon/svg-icon.service';
import { ToolbarTitleService } from '@jet/services/toolbar-title/toolbar-title.service';
import { shortTextFillIcon } from '@jet/svgs/short_text-fill';
import { TranslocoModule } from '@jsverse/transloco';

@Component({
  imports: [
    AnalyticsEventDirective,
    MatIcon,
    MatIconButton,
    MatProgressBar,
    MatToolbar,
    MatTooltip,
    RouterLink,
    TranslocoModule,
  ],
  selector: 'jet-toolbar',
  styles: `
    mat-progress-bar {
      bottom: 0;
      left: 0;
      position: absolute;
      right: 0;
      z-index: 2;
    }
  `,
  templateUrl: './toolbar.component.html',
})
export class ToolbarComponent {
  readonly #loggerService = inject(LoggerService);
  readonly #progressBarService = inject(ProgressBarService);
  readonly #svgIconService = inject(SvgIconService);
  readonly #toolbarTitleService = inject(ToolbarTitleService);

  protected readonly progressBarConfiguration: Signal<ProgressBarConfiguration>;
  protected readonly title: Signal<string>;
  protected readonly toggleMatSidenav = output<void>();

  public readonly isLargeViewport = input.required<boolean>();
  public readonly shouldAddSafeAreaPadding = input.required<boolean>();

  public constructor() {
    this.#svgIconService.addSvgIcons([
      shortTextFillIcon,
      { name: 'logo', url: './assets/logo.svg' },
    ]);

    this.progressBarConfiguration = this.#progressBarService.progressBarConfiguration;

    this.title = this.#toolbarTitleService.toolbarTitle;

    this.#loggerService.logComponentInitialization('ToolbarComponent');
  }
}
