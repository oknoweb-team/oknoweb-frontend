import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Button } from '../../../../shared/components/button/button';
import { TagSelector } from '../../../okno-submit/tag-selector/tag-selector';
import { PanelService } from '../../../../core/services/panel-service';
import { SubmitInfo, SubmissionEditPayload } from '../../../../core/models/submit.model';
import { PanelSubmissionReviews } from '../panel-submission-reviews/panel-submission-reviews';

@Component({
  selector: 'app-panel-submit-card',
  imports: [Button, ReactiveFormsModule, TagSelector, PanelSubmissionReviews],
  templateUrl: './panel-submit-card.html',
})
export class PanelSubmitCard {
  @Input() submission!: SubmitInfo;
  @Output() changed = new EventEmitter<void>();

  editMode: boolean = false;

  editName           = new FormControl("");
  editLink           = new FormControl("");
  editAdditionalInfo = new FormControl("");
  editAuthor         = new FormControl("");
  editDate           = new FormControl("");
  editAuthorId       = new FormControl("");

  editTags: string[] = [];

  rejectMode   = signal(false);
  rejectReason = new FormControl("Sorry... but")

  deleteMode = signal(false);

  private panelService: PanelService = inject(PanelService);

  ngOnInit() {
  }

  isUnverified(): boolean {
    return this.submission.status === "unverified"
  }

  onTagsChanged(tags: string[]):void {
    console.log(tags);
    this.editTags = tags;
  }

  approve() {
    this.panelService.pendSubmission(this.submission.id).subscribe(o => this.changed.emit());
  }

  reject() {
    this.rejectMode.set(true);
  }

  submitReject() {
    if (this.rejectReason.value) {
      this.panelService.rejectSubmission(this.submission.id, this.rejectReason.value).subscribe(o => this.changed.emit());
    }
  }

  cancelReject() {
    this.rejectMode.set(false);
  }

  delete() {
    this.deleteMode.set(true);
  }

  submitDelete() {
    this.panelService.deleteSubmission(this.submission.id).subscribe(o => this.changed.emit());
  }

  cancelDelete() {
    this.deleteMode.set(false)
  }

  edit() {
    this.editName.setValue(this.submission.name);
    this.editLink.setValue(this.submission.link);
    this.editAdditionalInfo.setValue(this.submission.additionalInfo);
    this.editAuthor.setValue(this.submission.author);
    if (this.submission.userId) {
      this.editAuthorId.setValue(this.submission.userId.toString());
    }
    this.editDate.setValue(this.submission.date);

    this.editMode = true;
  }

  saveChanges() {
    this.editMode = false;

    let authorId:number|null = Number(this.editAuthorId.value);
    if (authorId == 0) {
      authorId = null;
    }

    const payload: SubmissionEditPayload = {
      name : this.editName.value || "",
      author: this.editAuthor.value || "",
      link : this.editLink.value || "",
      additionalInfo : this.editAdditionalInfo.value || "",
      date: this.editDate.value || "",
      tags: this.editTags,
      author_id: authorId,
      token: null
    };

    this.panelService.editSubmission(this.submission.id, payload).subscribe(o => this.changed.emit());
  }

  discardChanges() {
    this.editMode = false;
  }
}
