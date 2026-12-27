import { Component, inject, signal } from '@angular/core';
import { PanelPage } from '../panel-page';
import { PanelService } from '../../../core/services/panel-service';
import { HttpErrorResponse } from '@angular/common/http';
import { EditRequest } from '../../../core/models/panel.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-panel-okno-id-edit-requests',
  imports: [],
  templateUrl: './panel-okno-id-edit-requests.html',
})
export class PanelOknoIdEditRequests
{
  private panelService = inject(PanelService);
  private readonly router = inject(Router);
  public requests = signal<EditRequest[]>([]);

  ngOnInit() {
    this.loadEdits();
  }

  accept(id: number) {
    this.panelService.aceptEdit(id).subscribe(() => this.loadEdits())

  }
  reject(id: number) {
    this.panelService.rejectEdit(id).subscribe(() => this.loadEdits())
  }

  loadEdits(): void {
    this.panelService.getEditRequests().subscribe({
      next: (data) => {
        this.requests.set(data)
      },
      error: (err: HttpErrorResponse) => {
        this.router.navigate(["/login"]);
      },
    });
  }
}
