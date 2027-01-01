import { inject, Injectable, signal } from "@angular/core";
import { catchError, map, Observable, of } from "rxjs"
import { OknoId } from "./models/oknoid.models";
import { OknoIdService } from "./services/oknoid-service";
import { HttpErrorResponse } from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class OknowebService {
  private _oknoId = signal<OknoId | null>(null);
  public readonly oknoId = this._oknoId.asReadonly();

  private oknoIdService = inject(OknoIdService);

  constructor() {}

  tryLogin(token:string): Observable<boolean> {
    return this.oknoIdService.login(token).pipe(
      map(res => {
        this.fetchMe();
        return true;
      }),
      catchError(() => of(false))
    );
  }

  fetchMe(callback?: (o:OknoId) => void, fail?:() => void) {
    this.oknoIdService.getMe().subscribe({
      next: (myOknoId) => {
        this._oknoId.set(myOknoId)
        if (callback) {
          callback(myOknoId)
        }
      },
      error: (err: HttpErrorResponse) => {
        if (fail) {
          fail()
        }
      },
      complete: () => { }
    });
  }
}
