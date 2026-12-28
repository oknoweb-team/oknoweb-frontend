import { Component, DOCUMENT, Inject, inject, signal } from '@angular/core';
import { OknoId } from '../../../core/models/oknoid.models';
import { OknoIdService } from '../../../core/services/oknoid-service';
import { ActivatedRoute, Router } from '@angular/router';
import { OknoIdBlock } from '../okno-id/okno-id-block';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-okno-id-page',
  imports: [OknoIdBlock, Sidebar],
  templateUrl: './okno-id-page.html',
  styleUrl: './okno-id-page.css',
})
export class OknoIdPage {
  public readonly Current = signal<OknoId | null>(null);

  private oknoIdService = inject(OknoIdService);
  private _route = inject(ActivatedRoute);
  private _router = inject(Router);

  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  constructor(@Inject(DOCUMENT) private document: Document) {}

  ngOnInit() {
    this.document.body.classList.add('min-h-screen');
    this.document.body.classList.add('bg-[url(/spider_blue.webp)]');
    this.document.body.classList.add('bg-repeat');

    this._route.params.subscribe((params) => {
      const providedID: string = params['id'];
      const id = providedID;

      this.oknoIdService.getOknoID(id).subscribe({
        next: (oknoId) => {
          this.Current.set(oknoId)

          const title = `Okno ID #${oknoId.id} ${oknoId.username || oknoId.first_name}`;
          const avatar = `https://oknoweb.ru/api/v2/user/${id}/avatar`;
          this.title.setTitle(title);

          this.meta.updateTag({ property: 'og:title', content: title });
          this.meta.updateTag({ property: 'og:description', content: oknoId.bio || ""});
          this.meta.updateTag({ property: 'og:image', content: avatar});
          this.meta.updateTag({ property: 'og:image:width', content: '800' });
          this.meta.updateTag({ property: 'og:image:height', content: '800' });
          this.meta.updateTag({ property: 'og:image:type', content: 'image/jpeg' });
          this.meta.updateTag({ property: 'og:url', content: window.location.href });
          this.meta.updateTag({ property: 'og:type', content: 'website' });

          this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
          this.meta.updateTag({ name: 'twitter:image', content: avatar });
        },
        error: (e) => {
          this._router.navigate(["home"])
        }
      });
    });
  }
  ngOnDestroy() {
    this.document.body.classList.remove('min-h-screen');
    this.document.body.classList.remove('bg-[url(/spider_blue.webp)]');
    this.document.body.classList.remove('bg-repeat');
  }
}
