import { Component, Inject, inject, signal } from '@angular/core';
import { Button } from '../../shared/components/button/button';
import { Block } from '../../shared/components/block/block';
import { DOCUMENT } from '@angular/common';
import { SubmitService } from '../../core/services/submit-service';
import { SubmitInfo } from '../../core/models/submit.model';
import { SubmissionsLine } from '../okno-submit/submissions-line/submissions-line';
import { Sidebar } from '../../shared/components/sidebar/sidebar';
import { PageService } from '../../core/services/page-service';

@Component({
  selector: 'app-home',
  imports: [Button, Block, SubmissionsLine, Sidebar],
  templateUrl: './home.html',
  styles: [],
})
export class Home {
  navigation : [string, string][] = [ ["ОБ OKNO", "about"], ["ССЫЛКИ", "links"], ["САБМИТ", "submit"], ["ДЖЕМЫ", "jams"], ["ДОНАТ", "donation"], ["КОНТРИБЬЮЕРЫ", "contributers"]]
  submissionsLine = signal<SubmitInfo[]>([]);

  private submitService = inject(SubmitService);
  private pageService = inject(PageService);

  ngOnInit() {
    this.pageService.setHome();
    this.pageService.setNavigation(this.navigation);

    this.submitService.getSubmissions().subscribe(subs => {
      const sorted = [...subs].sort((a, b) => {
        const [d1, m1, y1] = a.date.split('/').map(Number);
        const [d2, m2, y2] = b.date.split('/').map(Number);
        return new Date(y2, m2 - 1, d2).getTime() - new Date(y1, m1 - 1, d1).getTime();
      });

      this.submissionsLine.set(sorted.slice(0, 20));
    });
  }

  manifest() {
    this.pageService.switchToManifestPrelude()
  }

  submitForm() {
    this.pageService.switchToSubmitForm()
  }

  submit() {
    this.pageService.switchToSubmit()
  }

  jams() {
    this.pageService.switchToJams()
  }
}
