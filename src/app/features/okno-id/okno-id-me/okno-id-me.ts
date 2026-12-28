import { Component, DOCUMENT, Inject, inject, signal } from '@angular/core';
import { OknoId } from '../../../core/models/oknoid.models';
import { OknoIdService } from '../../../core/services/oknoid-service';
import { Block } from '../../../shared/components/block/block';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';
import { Button } from '../../../shared/components/button/button';
import { OknoIdBlock } from '../okno-id/okno-id-block';
import { OknoIdEditor } from '../okno-id-editor/okno-id-editor';
import { Router } from '@angular/router';
import { OknoIdCardDownload } from '../okno-id-card-download/okno-id-card-download';
import { SeoService } from '../../../core/services/seo-service';

@Component({
  selector: 'app-okno-id-me',
  imports: [Block, Button, Sidebar, OknoIdBlock, OknoIdEditor, OknoIdCardDownload],
  templateUrl: './okno-id-me.html',
  styleUrl: './okno-id-me.css',
})
export class OknoIdMe {
  public readonly Current = signal<OknoId | null>(null);
  public Loading = signal(true);
  public Edit = signal(false);

  private oknoIdService = inject(OknoIdService);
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
    this.oknoIdService.getMe().subscribe({
      next: (oknoId: OknoId) => {
        this.Current.set(oknoId);
        this.Loading.set(false);
      },
      error: (err) => {
        this.Loading.set(false);
        this.router.navigate(["/login"]);
      },
    });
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
