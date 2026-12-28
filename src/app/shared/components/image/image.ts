import { Component, inject, OnDestroy } from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { ImageLightboxContentComponent } from './image-lightbox-content';

@Component({
  selector: 'app-image',
  standalone: true,
  template: ``,
})
export class ImageComponent implements OnDestroy {
  private readonly overlay = inject(Overlay);
  private overlayRef: OverlayRef | null = null;

  show(src: string, alt = 'image'): void {
    this.close(); // dispose any existing overlay

    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'bg-black/60',
      positionStrategy: this.overlay.position().global(),
      scrollStrategy: this.overlay.scrollStrategies.block(),
    });

    const ref = this.overlayRef.attach(
      new ComponentPortal(ImageLightboxContentComponent)
    );
    ref.setInput('src', src);
    ref.setInput('alt', alt);

    ref.instance.closed.subscribe(() => this.close());
    this.overlayRef.backdropClick().subscribe(() => this.close());

    document.body.style.overflow = 'hidden';
  }

  close(): void {
    this.overlayRef?.dispose();
    this.overlayRef = null;
    document.body.style.overflow = '';
  }

  ngOnDestroy(): void {
    this.close();
  }
}
