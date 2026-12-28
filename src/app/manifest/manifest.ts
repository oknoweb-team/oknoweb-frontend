import { Component, DOCUMENT, inject, Inject } from '@angular/core';
import { Block } from '../shared/components/block/block';
import { RouterLink } from '@angular/router';
import { Sidebar } from '../shared/components/sidebar/sidebar';
import { SeoService } from '../core/services/seo-service';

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

  private seo = inject(SeoService);

  constructor(@Inject(DOCUMENT) private document: Document) { }
  ngOnInit() {
    this.seo.set({title: "OKNOWEB // МАНИФЕСТ", description: "-МАНИФЕСТ OKNO-"});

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
