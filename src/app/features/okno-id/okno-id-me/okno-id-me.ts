import { Component, inject, signal } from '@angular/core';
import { OknoIdBlock } from '../okno-id/okno-id-block';
import { OknoIdEditor } from '../okno-id-editor/okno-id-editor';
import { OknoIdCardDownload } from '../okno-id-card-download/okno-id-card-download';
import { OknowebService } from '../../../core/oknoweb-service';
import { PageService } from '../../../core/services/page-service';
import { NotificationsPage } from '../notifications-page/notifications-page';

@Component({
  selector: 'app-okno-id-me',
  imports: [OknoIdBlock, OknoIdEditor, OknoIdCardDownload, NotificationsPage],
  templateUrl: './okno-id-me.html',
})
export class OknoIdMe {
  public Loading = signal(true);
  public Edit = signal(false);

  private oknowebService = inject(OknowebService);
  public Current() { return this.oknowebService.oknoId() }

  private pageService = inject(PageService);

  ngOnInit() {
    this.pageService.setNavigation([]);
    this.pageService.setOknoIdMe();
    this.loadMe();
  }

  private loadMe() {
    this.oknowebService.fetchMe((o) => {}, () => this.pageService.switchToLogin());
  }

  toggleEdit() {
    this.Edit.set(!this.Edit());
    this.loadMe();
  }
}
