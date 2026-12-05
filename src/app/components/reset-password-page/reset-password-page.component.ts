import { NgOptimizedImage } from '@angular/common';
import { Component, inject, input, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButton, MatIconButton } from '@angular/material/button';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
} from '@angular/material/card';
import { MatError, MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { HasUnsavedChanges } from '@jet/interfaces/has-unsaved-changes.interface';
import { AlertService } from '@jet/services/alert/alert.service';
import { LoggerService } from '@jet/services/logger/logger.service';
import { ProgressBarService } from '@jet/services/progress-bar/progress-bar.service';
import { SvgIconService } from '@jet/services/svg-icon/svg-icon.service';
import { UserService } from '@jet/services/user/user.service';
import { closeFillIcon } from '@jet/svgs/close-fill';
import { TranslocoModule } from '@jsverse/transloco';
import { PageComponent } from '../page/page.component';

@Component({
  imports: [
    MatButton,
    MatCard,
    MatCardActions,
    MatCardContent,
    MatCardHeader,
    MatCardImage,
    MatError,
    MatFormField,
    MatIcon,
    MatIconButton,
    MatInput,
    MatLabel,
    MatSuffix,
    NgOptimizedImage,
    PageComponent,
    ReactiveFormsModule,
    RouterLink,
    TranslocoModule,
  ],
  selector: 'jet-reset-password-page',
  styles: ``,
  templateUrl: './reset-password-page.component.html',
})
export class ResetPasswordPageComponent implements HasUnsavedChanges, OnInit {
  readonly #formBuilder = inject(FormBuilder);
  readonly #router = inject(Router);
  readonly #alertService = inject(AlertService);
  readonly #loggerService = inject(LoggerService);
  readonly #progressBarService = inject(ProgressBarService);
  readonly #svgIconService = inject(SvgIconService);
  readonly #userService = inject(UserService);

  #isLoading: boolean;

  protected readonly resetPasswordFormGroup: FormGroup<{ email: FormControl<null | string> }>;

  public readonly email = input<null | string>(null);

  public constructor() {
    this.#svgIconService.addSvgIcons([closeFillIcon]);

    this.#isLoading = false;

    this.resetPasswordFormGroup = this.#formBuilder.group({
      email: this.#formBuilder.control<null | string>(null, [
        Validators.email,
        Validators.required,
      ]),
    });

    this.#loggerService.logComponentInitialization('ResetPasswordPageComponent');
  }

  public isDirty(): boolean {
    return this.resetPasswordFormGroup.dirty;
  }

  public markAsPristine(): void {
    this.resetPasswordFormGroup.markAsPristine();
  }

  public ngOnInit(): void {
    this.resetPasswordFormGroup.patchValue({ email: this.email() });
  }

  protected async resetPasswordForEmail(email: string): Promise<void> {
    if (this.#isLoading) {
      return;
    }

    this.#isLoading = true;

    this.resetPasswordFormGroup.disable();

    this.#progressBarService.showIndeterminateProgressBar();

    try {
      await this.#userService.resetPasswordForEmail(email);

      this.markAsPristine();

      void this.#router.navigateByUrl('/reset-password-email-sent');
    } catch (exception: unknown) {
      this.#loggerService.logException(exception);
      this.#alertService.showExceptionAlert(exception);
    } finally {
      this.#isLoading = false;
      this.resetPasswordFormGroup.enable();
      this.#progressBarService.hideProgressBar();
    }
  }
}
