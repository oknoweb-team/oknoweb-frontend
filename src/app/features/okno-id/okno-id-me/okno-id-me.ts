import { Component, DOCUMENT, Inject, inject, signal } from '@angular/core';
import { OknoId } from '../../../core/models/oknoid.models';
import { Block } from '../../../shared/components/block/block';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';
import { Button } from '../../../shared/components/button/button';
import { OknoIdBlock } from '../okno-id/okno-id-block';
import { OknoIdEditor } from '../okno-id-editor/okno-id-editor';
import { Router } from '@angular/router';
import { OknoIdCardDownload } from '../okno-id-card-download/okno-id-card-download';
import { SeoService } from '../../../core/services/seo-service';
import { OknowebService } from '../../../core/oknoweb-service';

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
  private readonly router = inject(Router);

  private seo = inject(SeoService);

  constructor(@Inject(DOCUMENT) private document: Document) {}

  ngOnInit() {
    this.seo.set({title: "OKNOWEB // ME", description: "-OKNOWEB OKNO ID ME PAGE-"})
    this.document.body.classList.add('min-h-screen');
    this.document.body.classList.add('bg-[url(/spider_blue.webp)]');
    this.document.body.classList.add('bg-repeat');

    this.loadMe();
  }

  private loadMe() {
    this.oknowebService.fetchMe();
  }

  toggleEdit() {
    this.Edit.set(!this.Edit());
    this.loadMe();
  }
  ngOnDestroy() {
    this.document.body.classList.remove('min-h-screen');
    this.document.body.classList.remove('bg-[url(/spider_blue.webp)]');
    this.document.body.classList.remove('bg-repeat');
  }
}
