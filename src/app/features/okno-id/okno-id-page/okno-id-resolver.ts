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
    return this.oknoIdService.getMe().pipe(
      tap(data => {
        const title = `Okno ID #${data.id} ${data.username || data.first_name}`;
        const avatar = `https://oknoweb.ru/api/v2/user/${data.id}/avatar`;
        this.seo.set({
          title: `OKNO_ID_#${data.id} | ${data.username ?? data.first_name}`,
          image: avatar,
        })}),
      catchError(() => of(undefined))
    );
  }
}
