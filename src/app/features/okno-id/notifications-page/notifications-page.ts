import { Component, inject, signal } from "@angular/core";
import { Notification } from "../../../core/models/oknoid.models";
import { OknoIdService } from "../../../core/services/oknoid-service";
import { PageService } from "../../../core/services/page-service";
import { Button } from "../../../shared/components/button/button";
import { Block } from "../../../shared/components/block/block";

@Component({
  imports: [Button, Block],
  selector: 'app-notifications-page',
  templateUrl: './notifications-page.html',
})
export class NotificationsPage {
  public notificationsNew = signal<Notification[]>([]);
  public notificationsOther = signal<Notification[]>([]);

  public updating = signal(true);

  private oknoIdService = inject(OknoIdService);
  private pageService = inject(PageService);

  ngOnInit() {
    this.pageService.setNotifications();

    this.oknoIdService.getNotificationsNew().subscribe((data) => this.notificationsNew.set(data))
    this.oknoIdService.getNotifications().subscribe((data) => {
      let other:Notification[] = []
      for (let n of data) {
        if (!this.notificationsNew().some(x => x.id == n.id)) {
          other.push(n);
        }
      }
      this.notificationsOther.set(other)
    })
  }
}
