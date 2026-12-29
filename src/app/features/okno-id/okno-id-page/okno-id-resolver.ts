import { Injectable, inject } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot } from '@angular/router';
import { catchError, Observable, of, tap } from 'rxjs';
import { OknoIdService } from '../../../core/services/oknoid-service';
import { OknoId } from '../../../core/models/oknoid.models';
import { PageService } from '../../../core/services/page-service';

@Injectable({ providedIn: 'root' })
export class OknoIdResolver implements Resolve<OknoId | undefined> {
  private pageService = inject(PageService);
  private oknoIdService = inject(OknoIdService);

  resolve(route: ActivatedRouteSnapshot): Observable<OknoId | undefined> {
    const id = route.paramMap.get('id');
    return this.oknoIdService.getOknoID(id!).pipe(
      tap(data => {
        this.pageService.setOknoIdPage(data)
      }),
      catchError(() => of(undefined))
    );
  };
}
