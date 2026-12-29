import { Component, DOCUMENT, Inject, inject, signal } from '@angular/core';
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
import { SeoService } from '../../../core/services/seo-service';
import { OknowebService } from '../../../core/oknoweb-service';

@Component({
  selector: 'app-okno-id-login',
  imports: [FormsModule, CommonModule, Block, Button, Sidebar],
  templateUrl: './okno-id-login.html',
  styleUrl: './okno-id-login.css',
})
export class OknoIdLogin {
  private oknowebService  = inject(OknowebService);
  private router: Router = inject(Router);
  protected seoService   = inject(SeoService);

  public token = '';
  public isLoading = false;
  public error = signal('');

  constructor(@Inject(DOCUMENT) private document: Document) {}

  ngOnInit() {
    this.document.body.classList.add('min-h-screen');
    this.document.body.classList.add('bg-[url(/spider.png)]');
    this.document.body.classList.add('bg-repeat');
  }

  onLogin() {
    this.seoService.set({title:"OKNOWEB // LOGIN", description: "LOG INTO YOUR OKNO_ID HERE"})

    this.isLoading = true;
    this.oknowebService.tryLogin(this.token).subscribe((result) => {
      if (result) {
        this.router.navigate(['/me']);
        this.isLoading = false;
      }
      else {
        this.error.set("Неверный токен");
        this.isLoading = false;
      }
    });
  }

  ngOnDestroy() {
    this.document.body.classList.remove('min-h-screen');
    this.document.body.classList.remove('bg-[url(/spider.png)]');
    this.document.body.classList.remove('bg-repeat');
    console.log('Login destroyed');
  }
}
