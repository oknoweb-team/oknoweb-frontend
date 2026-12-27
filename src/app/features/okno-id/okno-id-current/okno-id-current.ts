import { Component, inject, Input, signal } from '@angular/core';
import { OknoIdService } from '../../../core/services/oknoid-service';
import { OknoId } from '../../../core/models/oknoid.models';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-okno-id-current',
  imports: [RouterModule],
  templateUrl: './okno-id-current.html',
  styleUrl: './okno-id-current.css',
})
export class OknoIdCurrent {
  public readonly Current = signal<OknoId | null>(null);
  public Loading = signal(true);
  private oknoIdService = inject(OknoIdService);

  ngOnInit() {
    this.oknoIdService.getMe().subscribe({
      next: (oknoId: OknoId) => {
        this.Current.set(oknoId);
        this.Loading.set(false);
      },
      error: (err) => {
        this.Loading.set(false);
      },
    });
  }
  public avatar(): string
  {
    return this.oknoIdService.getAvatarLink();
  }
}
