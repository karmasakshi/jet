import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { APP_VERSION } from '@jet/constants/app-version.constant';
import { AnalyticsEventDirective } from '@jet/directives/analytics-event/analytics-event.directive';
import { LoggerService } from '@jet/services/logger/logger.service';
import { SvgIconService } from '@jet/services/svg-icon/svg-icon.service';
import { alternateEmailFillIcon } from '@jet/svgs/alternate_email-fill';
import { TranslocoModule } from '@jsverse/transloco';

@Component({
  imports: [
    AnalyticsEventDirective,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    TranslocoModule,
  ],
  selector: 'jet-footer',
  styles: ``,
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  readonly #loggerService = inject(LoggerService);
  readonly #svgIconService = inject(SvgIconService);

  protected readonly version: string;

  public constructor() {
    this.#svgIconService.addSvgIcons([alternateEmailFillIcon]);

    this.version = APP_VERSION;

    this.#loggerService.logComponentInitialization('FooterComponent');
  }
}
