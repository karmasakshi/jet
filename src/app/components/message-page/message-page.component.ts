import { NgOptimizedImage } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MatCard,
  MatCardActions,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { LoggerService } from '@jet/services/logger/logger.service';
import { TranslocoModule } from '@jsverse/transloco';
import { PageComponent } from '../page/page.component';

@Component({
  imports: [
    MatButton,
    MatCard,
    MatCardActions,
    MatCardHeader,
    MatCardImage,
    MatCardSubtitle,
    MatCardTitle,
    NgOptimizedImage,
    PageComponent,
    RouterLink,
    TranslocoModule,
  ],
  selector: 'jet-message-page',
  styles: ``,
  templateUrl: './message-page.component.html',
})
export class MessagePageComponent {
  readonly #loggerService = inject(LoggerService);

  public readonly case = input<
    'email-verification-pending' | 'reset-password-email-sent' | 'sign-in-link-sent' | undefined
  >(undefined);

  public constructor() {
    this.#loggerService.logComponentInitialization('MessagePageComponent');
  }
}
