import { inject, Service } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { SvgIcon } from '@jet/types/svg-icon.type';
import { LoggerService } from '../logger/logger.service';

@Service()
export class SvgIconService {
  readonly #matIconRegistry = inject(MatIconRegistry);
  readonly #domSanitizer = inject(DomSanitizer);
  readonly #loggerService = inject(LoggerService);

  readonly #addedSvgIconNames: Set<string>;

  public constructor() {
    this.#addedSvgIconNames = new Set();

    this.#loggerService.logServiceInitialization('SvgIconService');
  }

  public addSvgIcons(svgIcons: SvgIcon[]): void {
    for (const svgIcon of svgIcons) {
      if (this.#addedSvgIconNames.has(svgIcon.name)) {
        continue;
      }

      if ('data' in svgIcon) {
        this.#matIconRegistry.addSvgIconLiteral(
          svgIcon.name,
          this.#domSanitizer.bypassSecurityTrustHtml(svgIcon.data),
        );
      } else {
        this.#matIconRegistry.addSvgIcon(
          svgIcon.name,
          this.#domSanitizer.bypassSecurityTrustResourceUrl(svgIcon.url),
        );
      }

      this.#addedSvgIconNames.add(svgIcon.name);
    }
  }
}
