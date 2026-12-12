import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoggerService } from '@jet/services/logger/logger.service';
import { LoggerServiceMock } from '@jet/services/logger/logger.service.mock';
import { MockBuilder, NG_MOCKS_ROOT_PROVIDERS } from 'ng-mocks';
import { MessagePageComponent } from './message-page.component';

describe('MessagePageComponent', () => {
  let component: MessagePageComponent;
  let fixture: ComponentFixture<MessagePageComponent>;

  beforeEach(async () => {
    await MockBuilder(MessagePageComponent)
      .keep(NG_MOCKS_ROOT_PROVIDERS)
      .provide({ provide: LoggerService, useClass: LoggerServiceMock });

    fixture = TestBed.createComponent(MessagePageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
