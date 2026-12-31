import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Block } from '../../../shared/components/block/block';
import { Button } from '../../../shared/components/button/button';
import { Router } from '@angular/router';
import { OknowebService } from '../../../core/oknoweb-service';
import { PageService } from '../../../core/services/page-service';

@Component({
  selector: 'app-okno-id-login',
  imports: [FormsModule, CommonModule, Block, Button ],
  templateUrl: './okno-id-login.html',
})
export class OknoIdLogin {
  private oknowebService  = inject(OknowebService);
  private router: Router = inject(Router);
  protected pageService = inject(PageService);

  public token = '';
  public isLoading = false;
  public error = signal('');

  public registration = signal(false);

  ngOnInit() {
    this.pageService.setNavigation([]);
    this.pageService.setLogin()
  }

  onLogin() {
    this.isLoading = true;
    this.oknowebService.tryLogin(this.token).subscribe((result) => {
      if (result) {
        this.pageService.switchToMe()
        this.isLoading = false;
      }
      else {
        this.error.set("Неверный токен");
        this.isLoading = false;
      }
    });
  }

  registrationMode() {
    this.registration.set(true)
  }
}
