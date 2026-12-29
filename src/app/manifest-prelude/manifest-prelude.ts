import { Component, DOCUMENT, inject, Inject } from '@angular/core';
import { Block } from '../shared/components/block/block';
import { RouterLink } from '@angular/router';
import { Sidebar } from '../shared/components/sidebar/sidebar';
import { SeoService } from '../core/services/seo-service';
import { PageService } from '../core/services/page-service';

@Component({
  selector: 'app-manifest-prelude',
  imports: [ Block, RouterLink, Sidebar],
  templateUrl: './manifest-prelude.html',
})
export class ManifestPrelude {
  navigation:[string, string][] = [ ["ПРЕЛЮДИЯ", "prelude"], ["МАНИФЕСТ", "manifest"] ]
  private pageService = inject(PageService);

  ngOnInit() {
    this.pageService.setManifestPrelude()
    this.pageService.setNavigation(this.navigation)
  }
}
