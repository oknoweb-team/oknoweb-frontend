import { Component, computed, DOCUMENT, Inject, inject, Signal, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PanelSubmitCard } from '../panel-submit-card/panel-submit-card';
import { Button } from '../../../../shared/components/button/button';
import { PanelPage } from '../../panel-page';
import { SubmitInfo, SubmitStatus } from '../../../../core/models/submit.model';

@Component({
  selector: 'app-panel-submit',
  imports: [Button, CommonModule, FormsModule, PanelSubmitCard],
  templateUrl: './panel-submit.html',
})
export class PanelSubmit extends PanelPage {
  private _loading = signal(false);
  readonly loading = this._loading.asReadonly();

  private _currentPage = signal<SubmitStatus>("verified");
  readonly currentPage = this._currentPage.asReadonly();

  error = computed(() => this._error);

  selectedSubmissions = computed(() =>
  {
    if (this.currentPage() == 'verified') return this.verifiedSubmissions();
    if (this.currentPage() == 'unverified') return this.unverifiedSubmissions();

    return this.trash();
  })

  private _verified = signal<SubmitInfo[]>([]);
  readonly verifiedSubmissions = this._verified.asReadonly();

  private _unverified = signal<SubmitInfo[]>([]);
  readonly unverifiedSubmissions = this._unverified.asReadonly();

  private _trash = signal<SubmitInfo[]>([]);
  readonly trash = this._trash.asReadonly();

  private _error: string | null = null;

  private route = inject(ActivatedRoute);

  constructor() {
    super();

    this._currentPage.set('unverified')

    if (this.route.snapshot.queryParamMap.has("page")) {
      let page = this.route.snapshot.queryParamMap.get("page");

      if (page == 'verified') {
        this._currentPage.set('verified')
      }
      if (page == 'rejected') {
        this._currentPage.set('rejected')
      }
    }
  }

  protected override validationPassed(): void {
    this.loadSubmissions();
  }

  openPending() {
    this._currentPage.set("unverified");
    this.updateUrl();
  }

  openVerified() {
    this._currentPage.set("verified");
    this.updateUrl();
  }

  openTrash() {
    this._currentPage.set("rejected");
    this.updateUrl();
  }

  loadSubmissions() {
    this._loading.set(true);
    this.panelService.getSubmissions()
      .then(r => { if (!r.ok) throw new Error(r.status + ''); return r.json(); })
      .then((data: SubmitInfo[]) => {
        data = [...data].sort((a, b) => Number(a.id) - Number(b.id));

        this._unverified.set(data.filter(s => s.status === 'unverified'));
        this._verified.set(data.filter(s => s.status === 'verified'));
        this._trash.set(data.filter(s => s.status === 'rejected'));

        this._loading.set(false);
      })
      .catch(e => {
        this._error = 'Ошибка загрузки заявок (' + e.message + ')';
        this._loading.set(false);
      });
  }

  private updateUrl() {
    let param = "unverified";

    if (this.currentPage() == 'verified') {
      param = 'verified';
    }

    if (this.currentPage() == 'rejected') {
      param = 'rejected';
    }

    this.router.navigate([], {
      queryParams: { "page": param },
      queryParamsHandling: "replace"
    })
  }
}
