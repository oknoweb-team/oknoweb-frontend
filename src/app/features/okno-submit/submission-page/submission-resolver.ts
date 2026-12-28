import { Injectable, inject } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot } from '@angular/router';
import { catchError, Observable, of, tap } from 'rxjs';
import { SeoService } from '../../../core/services/seo-service';
import { SubmitService } from '../../../core/services/submit-service';
import { Submission } from '../submission/submission';
import { SubmitInfo } from '../../../core/models/submit.model';

@Injectable({ providedIn: 'root' })
export class OknoIdResolver implements Resolve<SubmitInfo | undefined> {
  private seo = inject(SeoService);
  private submitService = inject(SubmitService);

  resolve(route: ActivatedRouteSnapshot): Observable<SubmitInfo | undefined> {
    const id = route.paramMap.get('id');
    return this.submitService.getSubmission(id!).pipe(
      tap(data => {
        const title = `Submission #${data.id} | ${data.name}`;
        const avatar = `https://oknoweb.ru/api/submissions/${data.id}/cover_horizontal`;

        this.seo.set({
          title: title,
          description: data.additionalInfo,
          image: avatar,
        })}),
      catchError(() => of(undefined))
    );
  }
}
