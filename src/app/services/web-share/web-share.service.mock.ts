export class WebShareServiceMock {
  public readonly isSupported: boolean = true;

  public canShare(_data: ShareData): boolean {
    return true;
  }

  public async share(_data: ShareData): Promise<void> {
    // Do nothing
  }
}
