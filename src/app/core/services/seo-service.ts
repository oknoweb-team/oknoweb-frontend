import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private meta = inject(Meta);
  private title = inject(Title);

  set(data: { title: string; description?: string; image?: string; url?: string }) {
    this.title.setTitle(data.title);
    this.meta.updateTag({ property: 'og:title', content: data.title });
    this.meta.updateTag({ property: 'og:description', content: data.description ?? '' });
    if (data.image) {
      this.meta.updateTag({ property: 'og:image', content: data.image });
      this.meta.updateTag({ property: 'og:image:width', content: '1200' });
      this.meta.updateTag({ property: 'og:image:height', content: '630' });
      this.meta.updateTag({ name: 'twitter:image', content: data.image });
    }
    else {
      this.meta.updateTag({ property: 'og:image', content: "" });
      this.meta.updateTag({ property: 'og:image:width', content: '0' });
      this.meta.updateTag({ property: 'og:image:height', content: '0' });
      this.meta.updateTag({ name: 'twitter:image', content: '0' });
    }
    this.meta.updateTag({ property: 'og:url', content: data.url ?? '' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
  }

  bg(bg: string) {
    //todo
  }
}
