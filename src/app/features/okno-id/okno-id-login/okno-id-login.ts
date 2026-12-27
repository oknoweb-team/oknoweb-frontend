import { Component, DOCUMENT, Inject, inject } from '@angular/core';
import { OknoIdService } from '../../../core/services/oknoid-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Block } from '../../../shared/components/block/block';
import { Button } from '../../../shared/components/button/button';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';
import { Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { OknoId } from '../../../core/models/oknoid.models';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-okno-id-login',
  imports: [FormsModule, CommonModule, Block, Button, Sidebar],
  templateUrl: './okno-id-login.html',
  styleUrl: './okno-id-login.css',
})
export class OknoIdLogin {
  private oknoIdService = inject(OknoIdService);
  private router: Router = inject(Router);

  public token = '';
  public isLoading = false;
  public error = '';

  constructor(@Inject(DOCUMENT) private document: Document) {}

  ngOnInit() {
    this.document.body.classList.add('min-h-screen');
    this.document.body.classList.add('bg-[url(/spider.png)]');
    this.document.body.classList.add('bg-repeat');
  }

  onLogin() {
    this.isLoading = true;
    this.oknoIdService.login(this.token).subscribe({
      next: () => {
        // runs on success (HTTP 2xx)
        this.router.navigate(['/home']);
        this.isLoading = false;
      },
      error: (err: HttpErrorResponse) => {
        // runs on failure (HTTP 4xx/5xx, network error)
        console.log('fail');
        this.error = "Неверный токен";
        this.isLoading = false;
      },
    });;
  }

  ngOnDestroy() {
    this.document.body.classList.remove('min-h-screen');
    this.document.body.classList.remove('bg-[url(/spider.png)]');
    this.document.body.classList.remove('bg-repeat');
    console.log('Login destroyed');
  }
}
