import { Component, HostListener, input, output } from '@angular/core';

@Component({
  selector: 'app-image-lightbox-content',
  standalone: true,
  template: `
    <div
        class="fixed inset-0 flex flex-col items-center justify-center gap-3 p-6"
        (click)="closed.emit()"
      >
        <img
          [src]="src()"
          [alt]="alt()"
          class="min-h-[50vh] max-h-[80vh] max-w-[90vw] object-contain border-2 border-blue-500"
          (click)="$event.stopPropagation()"
        />

        <button
          type="button"
          (click)="closed.emit(); $event.stopPropagation()"
          class="rounded px-4 py-1.5 text-2xl font-main font-bold  text-white hover:scale-101 transitions-all hover:cursor-pointer"
        >
          X-close-X
        </button>
      </div>
    `,
})
export class ImageLightboxContentComponent {
  readonly src = input<string>('');
  readonly alt = input<string>('image');
  readonly closed = output<void>();

  @HostListener('document:keydown.escape')
    onEscape(): void {
      this.closed.emit();
    }
}
