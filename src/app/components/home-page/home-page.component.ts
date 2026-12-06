import { Component, inject } from '@angular/core';
import { LoggerService } from '@jet/services/logger/logger.service';
import { PageComponent } from '../page/page.component';

@Component({
  imports: [PageComponent],
  selector: 'jet-home-page',
  styles: ``,
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {
  readonly #loggerService = inject(LoggerService);

  protected readonly items: number[];

  public constructor() {
    this.items = Array.from({ length: 30 }, (_value, index) => index + 1);

    this.#loggerService.logComponentInitialization('HomePageComponent');
  }
}
