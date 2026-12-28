import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable } from 'rxjs';
import { Injectable } from "@angular/core";
import { OknoId, OknoIdEdit } from "../models/oknoid.models";

@Injectable({
  providedIn: 'root'
})
export class OknoIdService {
  constructor(private http: HttpClient) { }

  apiUrl: string = "/api/v2";

  login(token: string) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    return this.http.post(this.apiUrl + '/login', `"${token}"`, { headers });
  }

  getOknoID(id: string) {
    return this.http.get<OknoId>(this.apiUrl + `/user/${id}`, { transferCache: false });
  }

  getMe(): Observable<OknoId> {
    return this.http.get<OknoId>(this.apiUrl + `/me`, { transferCache: false });
  }

  getAvatarLink() : string{
    return window.location.origin + this.apiUrl + "/me/avatar";
  }

  getAvatarLinkOf(id:number) : string{
    return window.location.origin + this.apiUrl + "/user/"+id.toString()+"/avatar";
  }

  postMe(edit:OknoIdEdit): Observable<Object> {
    return this.http.post<OknoIdEdit>(this.apiUrl + `/me`, edit);
  }

  uploadAvatar(jpeg: Blob) {
    return this.http.post(this.apiUrl+"/me/avatar", jpeg)
  }
}
