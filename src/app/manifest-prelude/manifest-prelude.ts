import { Component, DOCUMENT, inject, Inject } from '@angular/core';
import { Block } from '../shared/components/block/block';
import { RouterLink } from '@angular/router';
import { Sidebar } from '../shared/components/sidebar/sidebar';
import { SeoService } from '../core/services/seo-service';

@Component({
  selector: 'app-manifest-prelude',
  imports: [ Block, RouterLink, Sidebar],
  templateUrl: './manifest-prelude.html',
})
export class ManifestPrelude {
  navigation:[string, string][] = [ ["ПРЕЛЮДИЯ", "prelude"], ["МАНИФЕСТ", "manifest"] ]
  private seo = inject(SeoService);

  constructor(@Inject(DOCUMENT) private document: Document) {}
  ngOnInit() {
    this.seo.set({title: "OKNOWEB // МАНИФЕСТ // ПРЕЛЮДИЯ", description: "-ПРЕЛЮДИЯ К МАНИФЕСТУ OKNO-"});

    this.document.body.classList.add('min-h-screen');
    this.document.body.classList.add('bg-[url(/spider.png)]');
    this.document.body.classList.add('bg-repeat');
  }
  ngOnDestroy() {
    this.document.body.classList.remove('min-h-screen');
    this.document.body.classList.remove('bg-[url(/spider.png)]');
    this.document.body.classList.remove('bg-repeat');
  }
}
