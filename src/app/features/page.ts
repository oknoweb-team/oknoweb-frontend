import { Directive, inject } from "@angular/core";
import { PageService } from "../core/services/page-service";
import { Router } from "@angular/router";
import { OknowebService } from "../core/oknoweb-service";

@Directive()
export abstract class Page {
  public readonly router = inject(Router);
  public readonly pageService = inject(PageService);
  public readonly oknowebService = inject(OknowebService);

  protected abstract init(): void;

  ngOnInit() {
    this.init();
  }
}
