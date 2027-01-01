import { Component, } from '@angular/core';
import { Block } from '../../../shared/components/block/block';
import { OknoIdLogin } from '../okno-id-login/okno-id-login';
import { Page } from '../../page';

@Component({
  selector: 'app-okno-id-login-page',
  imports: [Block, OknoIdLogin ],
  templateUrl: './okno-id-login-page.html',
})
export class OknoIdLoginPage extends Page {
  protected override init(): void {
    this.pageService.setNavigation([]);
    this.pageService.setLogin()

    this.oknowebService.fetchMe((o) => {
      this.pageService.switchToMe()
    })
  }

  succeed() {
    this.pageService.switchToMe()
  }
}
