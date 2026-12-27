import { Component, DOCUMENT, Inject, inject, signal } from '@angular/core';
import { OknoId } from '../../../core/models/oknoid.models';
import { OknoIdService } from '../../../core/services/oknoid-service';
import { ActivatedRoute, Router } from '@angular/router';
import { OknoIdBlock } from '../okno-id/okno-id-block';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';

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
