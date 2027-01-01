import { Component, computed, inject, signal, Signal } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Block } from '../../../shared/components/block/block';
import { SubmitService } from '../../../core/services/submit-service';
import { TagSelector } from '../tag-selector/tag-selector';
import { toSignal } from '@angular/core/rxjs-interop';
import { SubmitPayload, TagInfo } from '../../../core/models/submit.model';
import { Button } from '../../../shared/components/button/button';
import { OknowebService } from '../../../core/oknoweb-service';
import { Page } from '../../page';
import { ModalComponent } from '../../../shared/components/popup/popup';
import { OknoIdLogin } from '../../okno-id/okno-id-login/okno-id-login';

export const tagsResolver: ResolveFn<TagInfo[]> = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  const submitService = inject(SubmitService);
  return submitService.getTags();
};

export interface TagsRouteData
{
  tags: TagInfo[];
}

@Component({
  selector: 'app-submit',
  imports: [Button, Block, TagSelector, ReactiveFormsModule, ModalComponent, OknoIdLogin ],
  templateUrl: './submit.html',
})
export class Submit extends Page {
  modalOpen = signal(false);
  showRegistration = signal(false)

  private route  = inject(ActivatedRoute);
  private submitService = inject(SubmitService)

  private data = toSignal(this.route.data) as Signal<TagsRouteData>;

  name = new FormControl('');
  link = new FormControl('');
  additionalInfo = new FormControl('');
  author = new FormControl('');
  tags:string[] = [];

  availableTags = computed(() => this.data().tags as TagInfo[]);

  submitAccepted: boolean = false;

  protected override init(): void {
    this.pageService.setSubmitForm();
    this.pageService.setNavigation([]);

    if (this.oknowebService.oknoId()) {
      this.author.setValue(this.oknowebService.oknoId()!.username)
    }
  }

  onTagsChanged(tags: string[]):void {
    this.tags = tags;
  }

  openDialog() {
    this.modalOpen.set(true)
    this.showRegistration.set(false)
  }

  submit() {
    if (this.oknowebService.oknoId() == null) {
      this.modalOpen.set(true)
      return;
    }
    this.confirmSubmit();
  }

  confirmSubmit() {
    if (this.name.value && this.link.value && this.additionalInfo.value && this.author.value) {
      let payload: SubmitPayload = {
        name           : this.name.value,
        link           : this.link.value,
        additionalInfo : this.additionalInfo.value,
        author         : this.author.value,
        tags           : this.tags,
        token          : null,
      };

      this.submitService.submitNew(payload).subscribe(response => {
        this.submitAccepted = true;
        this.router.navigate([`/submit/success/${response.id}`]);
      });
      return;
    }
  }
}
