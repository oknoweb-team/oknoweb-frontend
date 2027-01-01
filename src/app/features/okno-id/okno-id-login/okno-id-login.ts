import { Component, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from '../../../shared/components/button/button';
import { Block } from '../../../shared/components/block/block';
import { CommonModule } from '@angular/common';
import { PageService } from '../../../core/services/page-service';
import { OknowebService } from '../../../core/oknoweb-service';

@Component({
  imports: [FormsModule, CommonModule, Block, Button, OknoIdLogin ],
  selector: 'app-okno-id-login',
  templateUrl: './okno-id-login.html',
})
export class OknoIdLogin {
  succeed = output<void>();

  private oknowebService  = inject(OknowebService);
  protected pageService = inject(PageService);

  public token = '';
  public isLoading = false;
  public error = signal('');

  public registration = signal(false);

  onLogin() {
    this.isLoading = true;
    this.oknowebService.tryLogin(this.token).subscribe((result) => {
      if (result) {
        this.succeed.emit();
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
