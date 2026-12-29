import { RenderMode, type ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'submit/:id',
    renderMode: RenderMode.Server,
  },
  {
    path: 'oknoid/:id',
    renderMode: RenderMode.Server,
  },
  {
    path: 'submit/success/:id',
    renderMode: RenderMode.Server,
  },
  {
    path: '**',
    renderMode: RenderMode.Client,
  },
];
