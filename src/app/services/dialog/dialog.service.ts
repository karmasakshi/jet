import { inject, injectAsync, Service, Signal } from '@angular/core';
import { ConfirmationDialogData } from '@jet/interfaces/confirmation-dialog-data.interface';
import { Direction } from '@jet/types/direction.type';
import { firstValueFrom } from 'rxjs';
import { LoggerService } from '../logger/logger.service';
import { SettingsService } from '../settings/settings.service';

@Service()
export class DialogService {
  readonly #loggerService = inject(LoggerService);
  readonly #settingsService = inject(SettingsService);

  readonly #matDialog = injectAsync(
    async () => (await import('@angular/material/dialog')).MatDialog,
  );

  readonly #direction: Signal<Direction>;

  public constructor() {
    this.#direction = this.#settingsService.direction;

    this.#loggerService.logServiceInitialization('DialogService');
  }

  public async confirm(confirmationDialogData: ConfirmationDialogData): Promise<boolean> {
    const matDialog = await this.#matDialog();
    const confirmationDialogComponent = (
      await import('@jet/components/confirmation-dialog/confirmation-dialog.component')
    ).ConfirmationDialogComponent;

    const isConfirmed = await firstValueFrom(
      matDialog
        .open(confirmationDialogComponent, {
          data: confirmationDialogData,
          direction: this.#direction(),
        })
        .afterClosed(),
    );

    return isConfirmed === true;
  }
}
