import { Router } from "@angular/router";
import { Directive, inject } from "@angular/core";
import { PageService } from "../../core/services/page-service";
import { PanelService } from "../../core/services/panel-service";

@Directive()
export abstract class PanelPage {
  protected router = inject(Router);
  protected pageService = inject(PageService);
  protected panelService = inject(PanelService);

  protected abstract validationPassed(): void;

  ngOnInit() {
    this.panelService.checkLogin().subscribe({
      next: () => {
        this.pageService.setPanel();
        this.validationPassed();
      },
      error: () => {
        this.router.navigate(['/panel/login']);
      }
    });
  }
}
