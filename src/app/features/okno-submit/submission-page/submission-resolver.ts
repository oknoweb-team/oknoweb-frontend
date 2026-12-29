import { Injectable, inject } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot } from '@angular/router';
import { catchError, Observable, of, tap } from 'rxjs';
import { SubmitService } from '../../../core/services/submit-service';
import { SubmitInfo } from '../../../core/models/submit.model';
import { PageService } from '../../../core/services/page-service';

@Injectable({ providedIn: 'root' })
export class SubmissionResolver implements Resolve<SubmitInfo | undefined> {
  private pageService = inject(PageService);
  private submitService = inject(SubmitService);

  resolve(route: ActivatedRouteSnapshot): Observable<SubmitInfo | undefined> {
    const id = route.paramMap.get('id');
    return this.submitService.getSubmission(id!).pipe(
      tap(data => {
        this.pageService.setSubmitPage(data);
      }),
      catchError(() => of(undefined))
    );
  }
}
