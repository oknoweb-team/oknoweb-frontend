import { Component, inject, signal } from '@angular/core';
import { Block } from '../../../shared/components/block/block';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';
import { Button } from '../../../shared/components/button/button';
import { OknoIdBlock } from '../okno-id/okno-id-block';
import { OknoIdEditor } from '../okno-id-editor/okno-id-editor';
import { OknoIdCardDownload } from '../okno-id-card-download/okno-id-card-download';
import { OknowebService } from '../../../core/oknoweb-service';
import { PageService } from '../../../core/services/page-service';

@Component({
  selector: 'app-okno-id-me',
  imports: [Block, Button, Sidebar, OknoIdBlock, OknoIdEditor, OknoIdCardDownload],
  templateUrl: './okno-id-me.html',
  styleUrl: './okno-id-me.css',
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
    this.oknowebService.fetchMe();
  }

  toggleEdit() {
    this.Edit.set(!this.Edit());
    this.loadMe();
  }
}
