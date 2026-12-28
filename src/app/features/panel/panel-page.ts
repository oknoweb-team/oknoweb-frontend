import { Router } from "@angular/router";
import { PanelService } from "../../core/services/panel-service";
import { Directive, DOCUMENT, Inject, inject } from "@angular/core";
import { SeoService } from "../../core/services/seo-service";

@Directive()
export abstract class PanelPage {
  protected router = inject(Router);
  protected panelService = inject(PanelService);
  protected seoService = inject(SeoService);

  protected abstract validationPassed(): void;

  ngOnInit() {
    this.panelService.checkLogin().subscribe({
      next: () => {
        this.seoService.set({title:"OKNOWEB // PANEL", description:"secret page... nobody should know about it"})
        this.validationPassed();
      },
      error: () => {
        this.router.navigate(['/panel/login']);
      }
    });
  }
}
