import { Component, effect, inject, input, Signal, untracked } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoggerService } from '@jet/services/logger/logger.service';
import { ToolbarTitleService } from '@jet/services/toolbar-title/toolbar-title.service';
import { translateSignal } from '@jsverse/transloco';

@Component({ imports: [], selector: 'jet-page', styles: ``, templateUrl: './page.component.html' })
export class PageComponent {
  readonly #activatedRoute = inject(ActivatedRoute);
  readonly #loggerService = inject(LoggerService);
  readonly #toolbarTitleService = inject(ToolbarTitleService);

  readonly #routeToolbarTitle: Signal<string>;

  public readonly toolbarTitle = input<string>();

  public constructor() {
    const routeData = this.#activatedRoute.snapshot.data;
    const toolbarTitleKey: string = routeData['toolbarTitleKey'] ?? routeData['titleKey'];

    this.#routeToolbarTitle = translateSignal(toolbarTitleKey);

    effect(
      () => {
        this.#loggerService.logEffectRun('toolbarTitle');

        const toolbarTitle: string = this.toolbarTitle() ?? this.#routeToolbarTitle();

        untracked(() => {
          this.#toolbarTitleService.setToolbarTitle(toolbarTitle);
        });
      },
      { debugName: 'toolbarTitle' },
    );

    this.#loggerService.logComponentInitialization('PageComponent');
  }
}
