import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable } from 'rxjs';
import { Injectable } from "@angular/core";
import { Notification, OknoId, OknoIdEdit } from "../models/oknoid.models";

@Injectable({
  providedIn: 'root'
})
export class OknoIdService {
  constructor(private http: HttpClient) { }

  apiV2Url: string = "/api/v2";
  apiUrl: string = "/api";

  login(token: string) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    return this.http.post(this.apiV2Url + '/login', `"${token}"`, { headers });
  }

  getOknoID(id: string) {
    return this.http.get<OknoId>(this.apiV2Url + `/user/${id}`, { transferCache: false });
  }

  getMe(): Observable<OknoId> {
    return this.http.get<OknoId>(this.apiV2Url + `/me`, { transferCache: false });
  }

  getAvatarLink() : string{
    return window.location.origin + this.apiV2Url + "/me/avatar";
  }

  getAvatarLinkOf(id:number) : string{
    return window.location.origin + this.apiV2Url + "/user/"+id.toString()+"/avatar";
  }

  postMe(edit:OknoIdEdit): Observable<Object> {
    return this.http.post<OknoIdEdit>(this.apiV2Url + `/me`, edit);
  }

  uploadAvatar(jpeg: Blob) {
    return this.http.post(this.apiV2Url+"/me/avatar", jpeg)
  }

  getNotifications() {
    return this.http.get<Notification[]>(this.apiUrl+"/profile/notifications")
  }

  getNotificationsNew() {
    return this.http.get<Notification[]>(this.apiUrl+"/profile/notifications?filter=new")
  }
}
