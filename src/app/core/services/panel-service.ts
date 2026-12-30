import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SubmissionEditPayload, TagCategoryInfo, TagInfo } from '../models/submit.model';
import {
  CommunityContentPayload,
  GameJamPayload,
} from '../models/gamejams.model';
import { EditRequest, LoginInfo } from '../models/panel.model';

@Injectable({
  providedIn: 'root',
})
export class PanelService {
  constructor(
    private http: HttpClient
  ) { }

  private apiUrl: string = '/api/panel';

  login(token: string): Observable<Object> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    return this.http.post(this.apiUrl + '/login', `"${token}"`, { headers });
  }

  checkLogin(): Observable<Object> {
    return this.http.get(this.apiUrl + '/check_login');
  }

  getSubmissions(): Promise<Response> {
    return fetch(this.apiUrl + '/submissions');
  }

  rejectSubmission(submissionId: string, reason: string) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    return this.http.post(this.apiUrl + '/submissions/' + submissionId + '/reject', {reason:reason}, {headers});
  }

  deleteSubmission(submissionId: string) {
    return this.http.delete(this.apiUrl + '/submissions/' + submissionId);
  }

  pendSubmission(submissionId: string) {
    return this.http.post(this.apiUrl + '/submissions/' + submissionId + '/pend', null);
  }

  postReview(submissionId: string, review: object) {
    return this.http.post(this.apiUrl + '/submissions/' + submissionId + '/reviews', review);
  }

  deleteReview(submissionId: string, reviewId: number) {
    return this.http.post(
      this.apiUrl + '/submissions/' + submissionId + '/reviews/' + reviewId + '/delete',
      null,
    );
  }

  editSubmission(submissionId: string, payload: SubmissionEditPayload): Observable<Object> {
    return this.http.post(this.apiUrl + '/submissions/' + submissionId + '/edit', payload);
  }

  postTag(tag: TagInfo) {
    return this.http.post(this.apiUrl + '/tags', tag);
  }

  editTag(tag: string, editedTag: TagInfo) {
    return this.http.post(this.apiUrl + '/tags/' + tag + '/edit', editedTag);
  }

  deleteTag(tag: string) {
    return this.http.post(this.apiUrl + '/tags/' + tag + '/delete', null);
  }

  postCategory(category: TagCategoryInfo) {
    return this.http.post(this.apiUrl + '/tags/categories/', category);
  }

  editCategory(category: string, editedCategory: TagCategoryInfo) {
    return this.http.post(this.apiUrl + '/tags/categories/' + category + '/edit', editedCategory);
  }

  deleteCategory(category: string) {
    return this.http.post(this.apiUrl + '/tags/categories/' + category + '/delete', null);
  }

  postGameJam(gamejam: GameJamPayload) {
    return this.http.post(this.apiUrl + '/gamejams', gamejam);
  }

  postGameJamContent(id: string, contentIds: string[]) {
    return this.http.post(this.apiUrl + '/gamejams/' + id + '/content', contentIds);
  }

  postCommunityContent(content: CommunityContentPayload) {
    return this.http.post(this.apiUrl + '/community/content', content);
  }

  deleteCommunityContent(id: string) {
    return this.http.post(this.apiUrl + '/community/content/' + id + "/remove", null);
  }

  getEditRequests() {
    return this.http.get<EditRequest[]>("api/panel/edit_requests")
  }

  aceptEdit(id: number) {
    return this.http.post("api/panel/edit_requests/"+id+"/approve", null)
  }

  rejectEdit(id: number) {
    return this.http.post("api/panel/edit_requests/" + id+"/reject", null)
  }
}
