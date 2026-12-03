import { RouterStateSnapshot } from '@angular/router';

export class DocumentMetaServiceMock {
  public updateTitle: (snapshot: RouterStateSnapshot) => void = () => undefined;
}
