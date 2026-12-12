import { HttpInterceptorFn } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { ProgressBarService } from '@jet/services/progress-bar/progress-bar.service';
import { ProgressBarServiceMock } from '@jet/services/progress-bar/progress-bar.service.mock';
import { progressBarInterceptor } from './progress-bar.interceptor';

describe('progressBarInterceptor', () => {
  const interceptor: HttpInterceptorFn = (req, next) =>
    TestBed.runInInjectionContext(() => progressBarInterceptor(req, next));

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: ProgressBarService, useClass: ProgressBarServiceMock }],
    });
  });

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });
});
