import { Component, input, output, signal, effect, HostListener } from '@angular/core';
import { Block } from '../block/block';
import { Button } from '../button/button';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [Block, Button],
  template: `
    @if (open()) {
      <div
        class="font-main font-bold absolute inset-0 z-50 flex items-center justify-center p-4"
        (click)="onBackdrop()"
        role="dialog"
        aria-modal="true">

        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

        <app-block
          color="pink-500"
          class="relative z-10 w-3/4 shadow-2xl animate-[pop_0.2s_ease-out]"
          (click)="$event.stopPropagation()">

          <div class="flex items-center justify-between border-b px-6 py-4">
            <div class="w-full text-3xl text-center">{{ title() }}</div>
          </div>

          <!-- body -->
          <div class="max-h-[70vh] md:text-2xl text-center overflow-y-auto py-2">
            <ng-content></ng-content>
          </div>

          <!-- footer (optional) -->
          @if (showFooter()) {
            <div class="flex w-full justify-between gap-2 border-t-2 border-blue-500 py-4">
              <app-button
                preset="full bluealt2 scale"
                class="w-full"
                (click)="close()">
                  Отмена
              </app-button>

              <app-button
                (click)="confirm.emit()"
                preset="full bluealt2 scale "
                class="w-full"
                >
                {{ confirmLabel() }}
              </app-button>
            </div>
          }
        </app-block>
      </div>
    }
  `,
  styles: [`
    @keyframes pop {
      from { opacity: 0; transform: scale(0.95); }
      to   { opacity: 1; transform: scale(1); }
    }
  `],
})
export class ModalComponent {
  open = input<boolean>(false);
  title = input<string>('');
  showFooter = input<boolean>(true);
  confirmLabel = input<string>('OK');

  closed = output<void>();
  confirm = output<void>();

  close() {
    this.closed.emit();
  }

  onBackdrop() {
    this.close();
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.open()) this.close();
  }
}
