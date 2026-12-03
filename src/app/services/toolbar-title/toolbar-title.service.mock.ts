import { signal, Signal, WritableSignal } from '@angular/core';

export class ToolbarTitleServiceMock {
  readonly #toolbarTitle: WritableSignal<string>;

  public readonly toolbarTitle: Signal<string>;

  public constructor() {
    this.#toolbarTitle = signal('');

    this.toolbarTitle = this.#toolbarTitle.asReadonly();
  }

  public setToolbarTitle(toolbarTitle: string): void {
    this.#toolbarTitle.set(toolbarTitle);
  }
}
