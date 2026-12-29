import { Component, DOCUMENT, inject, Inject } from '@angular/core';
import { Block } from '../shared/components/block/block';
import { RouterLink } from '@angular/router';
import { Sidebar } from '../shared/components/sidebar/sidebar';
import { SeoService } from '../core/services/seo-service';
import { PageService } from '../core/services/page-service';

@Component({
  selector: 'app-manifest',
  imports: [Block, RouterLink, Sidebar],
  templateUrl: './manifest.html',
})
export class Manifest {
  public navigation: [string, string][] = [
    ["ПРОБЛЕМЫ", "problems"],
    ["РЕШЕНИЯ", "solutions"],
    ["ДЕЙСТВИЯ", "actions"],
    ["ПРОЕКТЫ", "projects"],
    ["ЦЕЛИ", "goals"],
  ]

  private pageService = inject(PageService);

  ngOnInit() {
    this.pageService.setManifest()
    this.pageService.setNavigation(this.navigation)
  }

}
