import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SubmitService } from '../../../core/services/submit-service';
import { SubmitInfo } from '../../../core/models/submit.model';
import { Block } from '../../../shared/components/block/block';
import { Button } from '../../../shared/components/button/button';
import { Submission } from '../submission/submission';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';
import { PageService } from '../../../core/services/page-service';

@Component({
  selector: 'app-submission-page',
  imports: [Block, Button, Submission, Sidebar],
  templateUrl: './submission-page.html',
})
export class SubmissionPage {
  private _submission = signal<SubmitInfo | null>(null);
  public submission = this._submission.asReadonly();

  private _route = inject(ActivatedRoute);
  private _submitService = inject(SubmitService);
  private _pageService = inject(PageService);

  openReview() {}

  ngOnInit() {
    this._route.params.subscribe((params) => {
      const providedID: string = params['id'];
      const id = providedID;

      this._submitService.getSubmission(id).subscribe({
        next: (submission) => {
          this._submission.set(submission);
          this._pageService.setSubmitPage(submission);
        },
        error: (e) => {
          this._pageService.switchToHome();
        }
      });
    });
  }
}
