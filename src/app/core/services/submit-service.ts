import { Observable } from "rxjs"
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { SubmissionReview, SubmitInfo, SubmitPayload, TagCategoryInfo, TagInfo } from "../models/submit.model";

@Injectable({
  providedIn: 'root'
})
export class SubmitService {
  constructor(private http: HttpClient) {}

  apiUrl: string = "/api";

  submitNew(payload: SubmitPayload): Observable<SubmitInfo> {
    return this.http.post<SubmitInfo>(this.apiUrl + '/submit', payload);
  }

  getReviews(id: string): Observable<SubmissionReview[]> {
    return this.http.get<SubmissionReview[]>(this.apiUrl+"/submissions/"+id+"/reviews");
  }

  getSubmissions(): Observable<SubmitInfo[]> {
    return this.http.get<SubmitInfo[]>(this.apiUrl + "/v2/submissions");
  }

  getSubmissionsCount(): Observable<number> {
    return this.http.get<number>(this.apiUrl + "/v2/submissions/verified/count");
  }

  getSubmission(id: string): Observable<SubmitInfo> {
    return this.http.get<SubmitInfo>(this.apiUrl + "/v2/submissions/" + id, { transferCache: false });
  }

  getSubmissionHorizontalCover(id: string): string {
    return "https://oknoweb.ru"+this.apiUrl+"/submissions/" + id + "/cover_horizontal";
  }

  getSubmissionVerticalCover(id: string): string {
    return "https://oknoweb.ru"+this.apiUrl+"/submissions/" + id + "/cover_vertical";
  }

  getCategories(): Observable<TagCategoryInfo[]> {
    return this.http.get<TagCategoryInfo[]>(this.apiUrl + "/tags/categories");
  }

  getCategoriesNotPanelOnly(): Observable<TagCategoryInfo[]> {
    return this.http.get<TagCategoryInfo[]>(this.apiUrl + "/tags/categories/notPanelOnly");
  }

  getTags(): Observable<TagInfo[]> {
    return this.http.get<TagInfo[]>(this.apiUrl + "/tags");
  }

  getTagsInCategory(category:string): Observable<string[]> {
    return this.http.get<string[]>(this.apiUrl + "/tags/categories/" + category)
  }

  getSubmissionsFrom(id: number): Observable<SubmitInfo[]>  {
    return this.http.get<SubmitInfo[]>(this.apiUrl + "/v2/submissions?author_id="+id)
  }
}
