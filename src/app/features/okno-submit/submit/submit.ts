import { Component, computed, inject, Inject, Signal } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, ResolveFn, Router, RouterStateSnapshot } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Block } from '../../../shared/components/block/block';
import { SubmitService } from '../../../core/services/submit-service';
import { TagSelector } from '../tag-selector/tag-selector';
import { toSignal } from '@angular/core/rxjs-interop';
import { SubmitPayload, TagInfo } from '../../../core/models/submit.model';
import { Button } from '../../../shared/components/button/button';
import { PageService } from '../../../core/services/page-service';
import { OknowebService } from '../../../core/oknoweb-service';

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
  imports: [Button, Block, TagSelector, ReactiveFormsModule ],
  templateUrl: './submit.html',
})
export class Submit {
  private router = inject(Router);
  private route  = inject(ActivatedRoute);
  private pageService = inject(PageService);
  private oknowebService = inject(OknowebService);

  private data = toSignal(this.route.data) as Signal<TagsRouteData>;

  name = new FormControl('');
  link = new FormControl('');
  additionalInfo = new FormControl('');
  author = new FormControl('');
  tags:string[] = [];

  availableTags = computed(() => this.data().tags as TagInfo[]);

  submitAccepted: boolean = false;

  constructor(private submitService: SubmitService) {}

  ngOnInit() {
    this.pageService.setSubmitForm();
    this.pageService.setNavigation([]);

    if (this.oknowebService.oknoId()) {
      this.author.setValue(this.oknowebService.oknoId()!.username)
    }
  }

  onTagsChanged(tags: string[]):void {
    this.tags = tags;
  }

  submit() {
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
