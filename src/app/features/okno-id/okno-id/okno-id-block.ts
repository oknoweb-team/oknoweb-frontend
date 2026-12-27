import { Component, inject, Input } from '@angular/core';
import { OknoId } from '../../../core/models/oknoid.models';
import { Block } from '../../../shared/components/block/block';
import { OknoIdService } from '../../../core/services/oknoid-service';

@Component({
  selector: 'app-okno-id-block',
  imports: [Block],
  templateUrl: './okno-id-block.html',
  styleUrl: './okno-id-block.css',
})
export class OknoIdBlock {
  private oknoIdService = inject(OknoIdService);
  @Input() public oknoId!: OknoId;

  format(link:string): string {
    return link.replace("https://", "").replace("www.", "")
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
}
