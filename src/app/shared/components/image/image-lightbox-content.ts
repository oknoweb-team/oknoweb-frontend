import { Component, HostListener, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-image-lightbox-content',
  standalone: true,
  template: `
    <div
        class="fixed inset-0 flex flex-col items-stretch justify-center gap-3 md:p-6 animate-[fadeIn_0.3s_ease-out]"

      >
        <div
          class="text-2xl font-main font-bold  text-white text-center"
        >
          {{title()}}
        </div>

        <img
          [src]="images()[current()]"
          [alt]="alt()"
          class="w-auto md:max-h-[70vh] object-contain"
          (click)="$event.stopPropagation()"
        />

        <div class="absolute bottom-0 left-0 right-0 w-full overflow-x-auto pt-5 pb-5">
          <div class="flex gap-4 w-max mx-auto">
            @for (image of images(); track $index) {
              <img
                [src]="image"
                [alt]="alt()"
                class="h-20 md:h-[10] object-contain border-2 border-blue-500 hover:cursor-pointer hover:scale-105 active:scale-95 transition-transform shrink-0"
                (click)="current.set($index)"
              />
            }
          </div>
        </div>

        <button
          type="button"
          (click)="closed.emit(); $event.stopPropagation()"
          class="rounded px-4 py-1.5 text-2xl font-main font-bold  text-white hover:scale-101 transitions-all hover:cursor-pointer"
        >
          X-close-X
        </button>
      </div>
    `,
  styles: `
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }`
})
export class ImageLightboxContentComponent {
  readonly title = input<string>('');
  readonly default = input<number>(0);
  readonly images = input<string>('');
  readonly alt = input<string>('image');
  readonly closed = output<void>();

  readonly current = signal(0);

  ngOnInit() {
    this.current.set(this.default())
  }
}
