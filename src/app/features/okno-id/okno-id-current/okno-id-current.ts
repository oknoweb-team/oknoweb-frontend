import { Component, inject, Input, signal } from '@angular/core';
import { OknoIdService } from '../../../core/services/oknoid-service';
import { RouterModule } from '@angular/router';
import { OknowebService } from '../../../core/oknoweb-service';

@Component({
  selector: 'app-okno-id-current',
  imports: [RouterModule],
  templateUrl: './okno-id-current.html',
  styleUrl: './okno-id-current.css',
})
export class OknoIdCurrent {
  private oknoIdService = inject(OknoIdService);
  public oknowebService = inject(OknowebService);

  public Current() { return this.oknowebService.oknoId() }

  ngOnInit() {
    this.oknowebService.fetchMe();
  }

  public avatar(): string
  {
    return this.oknoIdService.getAvatarLink();
  }
}
