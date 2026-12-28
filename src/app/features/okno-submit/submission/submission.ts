import { afterNextRender, Component, inject, Input, signal } from '@angular/core';
import { SubmitInfo } from '../../../core/models/submit.model';
import { SubmissionReviews } from '../submission-reviews/submission-reviews';
import { SubmitService } from '../../../core/services/submit-service';
import { toObservable } from '@angular/core/rxjs-interop';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';
import { ImageComponent } from '../../../shared/components/image/image';

@Component({
  selector: 'app-submission',
  imports: [ SubmissionReviews, Sidebar, ImageComponent ],
  templateUrl: './submission.html',
})
export class Submission {
  @Input("submission") submission!: SubmitInfo;

  public coverUrl = signal<string | null>(null)
  public isHorizontal = signal(true);

  public screenshots= signal<string[]>([]);

  public horizontalObservable = toObservable(this.isHorizontal);

  private submitService = inject(SubmitService);

  constructor() {
    afterNextRender(() => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      this.isHorizontal.set(width > height);
      this.horizontalObservable.subscribe(() => {
        if (this.isHorizontal()) {
          this.submitService.getSubmissionHorizontalCover(this.submission.id).subscribe((b) => this.coverUrl.set(URL.createObjectURL(b)));
        }
        else {
          this.submitService.getSubmissionVerticalCover(this.submission.id).subscribe((b) => this.coverUrl.set(URL.createObjectURL(b)));
        }
      })
    });
  }

  ngOnInit() {
    let screenshots = [];
    for (let i = 0; i < this.submission.screenshotsCount; i++) {
      screenshots.push(`https://oknoweb.ru/api/v2/submissions/${this.submission.id}/screenshoots/${i}`)
    }
    this.screenshots.set(screenshots);
  }
}
