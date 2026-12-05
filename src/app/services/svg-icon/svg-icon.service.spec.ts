import { TestBed } from '@angular/core/testing';
import { MatIconRegistry } from '@angular/material/icon';
import { LoggerService } from '../logger/logger.service';
import { LoggerServiceMock } from '../logger/logger.service.mock';
import { SvgIconService } from './svg-icon.service';

describe('SvgIconService', () => {
  let service: SvgIconService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: LoggerService, useClass: LoggerServiceMock }],
    });
    service = TestBed.inject(SvgIconService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add each svg icon once', () => {
    const matIconRegistry = TestBed.inject(MatIconRegistry);
    const addSvgIconLiteral = vi.spyOn(matIconRegistry, 'addSvgIconLiteral');
    const addSvgIcon = vi.spyOn(matIconRegistry, 'addSvgIcon');
    const svgIcons = [
      { data: '<svg></svg>', name: 'literal' },
      { name: 'url', url: './assets/url.svg' },
    ];

    service.addSvgIcons(svgIcons);
    service.addSvgIcons(svgIcons);

    expect(addSvgIconLiteral).toHaveBeenCalledOnce();
    expect(addSvgIcon).toHaveBeenCalledOnce();
  });
});
