import { Component, inject, Input, signal } from '@angular/core';
import { OknoId } from '../../../core/models/oknoid.models';
import { Block } from '../../../shared/components/block/block';
import { OknoIdService } from '../../../core/services/oknoid-service';
import { HttpClient } from '@angular/common/http';
import { SubmitInfo } from '../../../core/models/submit.model';
import { SubmitService } from '../../../core/services/submit-service';
import { Button } from '../../../shared/components/button/button';
import { RouterLink } from '@angular/router';
import { NotificationsPage } from '../notifications-page/notifications-page';

@Component({
  selector: 'app-okno-id-block',
  imports: [Block, Button, RouterLink],
  templateUrl: './okno-id-block.html',
})
export class OknoIdBlock {
  private oknoIdService = inject(OknoIdService);
  private submitService  = inject(SubmitService);

  private readonly http = inject(HttpClient);

  @Input() public oknoId!: OknoId;

  submissions = signal<SubmitInfo[]>([]);

  ngOnInit() {
    this.submitService.getSubmissionsFrom(this.oknoId.id).subscribe((data) => {
      this.submissions.set(data);
    });
  }

  format(link:string): string {
    return link.replace("https://", "").replace("www.", "")
  }

  nickname(): string {
    if (this.oknoId.username) return this.oknoId.username;
    return this.oknoId.first_name;
  }

  rep(): number {
    return this.oknoId.reputation;
  }

  respect(): number {
    return this.oknoId.respect;
  }

  bio(): string | null | undefined {
    return this.oknoId.bio;
  }

  itch(): string | null | undefined {
    return this.oknoId.itch;
  }

  youtube(): string | null | undefined {
    return this.oknoId.youtube ;
  }

  github(): string | null | undefined {
    return this.oknoId.github;
  }

  soundcloud(): string | null | undefined {
    return this.oknoId.soundcloud;
  }

  bandcamp(): string | null | undefined {
    return this.oknoId.bandcamp;
  }

  telegram_channel(): string | null | undefined {
    return this.oknoId.tg_channel;
  }

  avatar(): string {
    return this.oknoIdService.getAvatarLinkOf(this.oknoId.id);
  }

  downloadImage(url: string, filename = `okno_id_#${this.oknoId.id}.jpg`): void {
    this.http.get(url, { responseType: 'blob' }).subscribe({
      next: (blob) => {
        const objectUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = objectUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(objectUrl);
      },
      error: (err) => console.log('fail', err),
    });
  }

  submitCover(id:string) {
    return this.submitService.getSubmissionHorizontalCover(id);
  }
  routerLink(id: string) {
    return ["/submit/"+id]
  }
}
