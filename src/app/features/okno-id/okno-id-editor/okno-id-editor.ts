import { Component, ElementRef, inject, Input, output, signal, viewChild } from '@angular/core';
import { OknoId, OknoIdEdit } from '../../../core/models/oknoid.models';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormControl } from '@angular/forms';
import { Button } from '../../../shared/components/button/button';
import { Block } from '../../../shared/components/block/block';
import { OknoIdService } from '../../../core/services/oknoid-service';
import { OknowebService } from '../../../core/oknoweb-service';

type OknoIdForm = FormGroup<{
  bio: FormControl<string | null>;
  itch: FormControl<string | null>;
  youtube: FormControl<string | null>;
  tg_channel: FormControl<string | null>;
  soundcloud: FormControl<string | null>;
  bandcamp: FormControl<string | null>;
  github: FormControl<string | null>;
  boosty: FormControl<string | null>;
  site: FormControl<string | null>;
}>;

@Component({
  selector: 'app-okno-id-editor',
  imports: [CommonModule, ReactiveFormsModule, Button, Block],
  templateUrl: './okno-id-editor.html',
  styleUrl: './okno-id-editor.css',
})
export class OknoIdEditor {
  @Input() public oknoId!: OknoId;

  private readonly fb = inject(FormBuilder);
  private readonly oknoIdService = inject(OknoIdService);
  private readonly oknowebService = inject(OknowebService);

  public avatarUpdated = signal(false);

  public avatar = signal("");
  public sendingChanges = signal(false);

  readonly quit = output<void>();
  readonly busy = signal(false);
  readonly error = signal<string | null>(null);

  readonly avatarImg = viewChild<ElementRef<HTMLImageElement>>('avatarImg');

  readonly form = this.fb.group({
    bio: this.fb.control<string | null>(null),
    itch: this.fb.control<string | null>(null),
    youtube: this.fb.control<string | null>(null),
    tg_channel: this.fb.control<string | null>(null),
    soundcloud: this.fb.control<string | null>(null),
    bandcamp: this.fb.control<string | null>(null),
    github: this.fb.control<string | null>(null),
    boosty: this.fb.control<string | null>(null),
    site: this.fb.control<string | null>(null),
  }) as OknoIdForm;

  ngOnInit() {
    this.loadOknoId(this.oknoId);
  }

  apply() {
    this.oknoIdService.postMe(this.createOknoIdEdit()).subscribe(() => {
      this.quit.emit();
      this.oknowebService.fetchMe();
    });
  }

  cancel() {
    this.quit.emit();
  }

  loadOknoId(oknoId: OknoId): void {
    this.form.patchValue({
      bio: oknoId.bio,
      itch: oknoId.itch,
      youtube: oknoId.youtube,
      tg_channel: oknoId.tg_channel,
      soundcloud: oknoId.soundcloud,
      bandcamp: oknoId.bandcamp,
      github: oknoId.github,
      boosty: oknoId.boosty,
      site: oknoId.site,
    });
    this.avatar.set(this.oknoIdService.getAvatarLink());
  }

  createOknoIdEdit(): OknoIdEdit {
    return this.form.getRawValue();
  }

  async onFileSelected(event: Event): Promise<void> {
      const input = event.target as HTMLInputElement;
      const file = input.files?.[0];
      input.value = '';
      if (!file) return;

      this.error.set(null);
      this.busy.set(true);

      try {
        const jpegBlob = await this.recodetoJpeg(file, 512, 0.85);

        this.oknoIdService.uploadAvatar(jpegBlob).subscribe(() => {
          const img = this.avatarImg()?.nativeElement;
          if (img) {
            const src = this.avatarImg()?.nativeElement.getAttribute('src');
            if (!src) return;

            img.src = URL.createObjectURL(jpegBlob);

            this.avatarUpdated.set(true)
          }
        });
      } catch (e) {
        this.error.set(e instanceof Error ? e.message : 'Failed to process image');
      } finally {
        this.busy.set(false);
      }
    }

  //todo move to another class
  private async recodetoJpeg(
      file: File,
      targetSize = 800,
      quality = 0.85
    ): Promise<Blob> {
      if (!file.type.startsWith('image/')) {
        throw new Error('Not an image file');
      }

      const bitmap = await this.loadBitmap(file);

      // Largest centered square from the source
      const side = Math.min(bitmap.width, bitmap.height);
      const sx = (bitmap.width - side) / 2;
      const sy = (bitmap.height - side) / 2;

      const canvas = document.createElement('canvas');
      canvas.width = targetSize;
      canvas.height = targetSize;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas not supported');

      // White background — JPEG has no alpha
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, targetSize, targetSize);

      // Center-crop the short side and scale to 800×800
      ctx.drawImage(bitmap, sx, sy, side, side, 0, 0, targetSize, targetSize);

      if ('close' in bitmap) bitmap.close();

      return await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error('JPEG encode failed'))),
          'image/jpeg',
          quality
        );
      });
    }

    private async loadBitmap(file: File): Promise<ImageBitmap | HTMLImageElement> {
      if ('createImageBitmap' in window) {
        try {
          return await createImageBitmap(file, { imageOrientation: 'from-image' });
        } catch {
        }
      }

      return await new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          URL.revokeObjectURL(url);
          resolve(img);
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          reject(new Error('Failed to load image'));
        };
        img.src = url;
      });
    }
}
