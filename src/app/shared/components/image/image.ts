import { Component, inject, Injector, OnDestroy, PLATFORM_ID } from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { ImageLightboxContentComponent } from './image-lightbox-content';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-image',
  standalone: true,
  template: ``,
})
export class ImageComponent implements OnDestroy {
  private overlayRef: OverlayRef | null = null;
  private readonly platformId = inject(PLATFORM_ID);
  private readonly injector = inject(Injector);

  show(title:string, current: number, images:string[], alt = 'image'): void {
    if (!isPlatformBrowser(this.platformId)) return;   // never run on server/hydration

    const overlay = this.injector.get(Overlay);        // resolved at click time
    this.close();

    this.overlayRef = overlay.create({
      hasBackdrop: true,
      backdropClass: 'bg-black/90',
      positionStrategy: overlay.position().global(),
      scrollStrategy: overlay.scrollStrategies.block(),
    });

    const ref = this.overlayRef.attach(
      new ComponentPortal(ImageLightboxContentComponent, null, this.injector)
    );
    ref.setInput('title', title);
    ref.setInput('default', current);
    ref.setInput('images', images);
    ref.setInput('alt', alt);
    ref.instance.closed.subscribe(() => this.close());
    this.overlayRef.backdropClick().subscribe(() => this.close());

    document.body.style.overflow = 'hidden';
  }

  close(): void {
    this.overlayRef?.dispose();
    this.overlayRef = null;
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
    }
  }

  ngOnDestroy(): void {
    this.close();
  }
}
