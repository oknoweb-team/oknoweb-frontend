import { Injectable, inject } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot } from '@angular/router';
import { catchError, Observable, of, tap } from 'rxjs';
import { SeoService } from '../../../core/services/seo-service';
import { OknoIdService } from '../../../core/services/oknoid-service';
import { OknoId } from '../../../core/models/oknoid.models';

@Injectable({ providedIn: 'root' })
export class OknoIdResolver implements Resolve<OknoId | undefined> {
  private seo = inject(SeoService);
  private oknoIdService = inject(OknoIdService);

  resolve(route: ActivatedRouteSnapshot): Observable<OknoId | undefined> {
    const id = route.paramMap.get('id');
    return this.oknoIdService.getOknoID(id!).pipe(
      tap(data => {
        const title = `OKNO_ID_#${data.id} | ${data.username ?? data.first_name}`;
        const avatar = `https://oknoweb.ru/api/v2/user/${data.id}/avatar`;
        this.seo.set({
          title: title,
          description: data.bio || "",
          image: avatar,
        })
      }),
      catchError(() => of(undefined))
    );
  };
}
