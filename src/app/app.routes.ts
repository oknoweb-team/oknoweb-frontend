import type { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Submissions } from './features/okno-submit/submissions/submissions'
import { Submit, tagsResolver } from './features/okno-submit/submit/submit';
import { SubmitSuccess } from './features/okno-submit/submit-success/submit-success';
import { SubmissionPage } from './features/okno-submit/submission-page/submission-page';
import { PanelLogin } from './features/panel/panel-login/panel-login';
import { PanelRoot } from './features/panel/panel-root/panel-root';
import { PanelSubmit } from './features/panel/submit/panel-submit/panel-submit';
import { PanelSubmitTags } from './features/panel/submit/panel-submit-tags/panel-submit-tags';
import { Manifest } from './manifest/manifest';
import { ManifestPrelude } from './manifest-prelude/manifest-prelude';
import { GamejamsPanel } from './features/panel/gamejams/gamejams-panel/gamejams-panel';
import { GamejamsPage } from './features/gamejams-page/gamejams-page';
import { CommunityContentEditor } from './features/panel/community-content-editor/community-content-editor';
import { OknoIdLoginPage } from './features/okno-id/okno-id-login-page/okno-id-login-page';
import { OknoIdMe } from './features/okno-id/okno-id-me/okno-id-me';
import { PanelOknoIdEditRequests } from './features/panel/panel-okno-id-edit-requests/panel-okno-id-edit-requests';
import { OknoIdPage } from './features/okno-id/okno-id-page/okno-id-page';
import { OknoIdResolver } from './features/okno-id/okno-id-page/okno-id-resolver';
import { SubmissionResolver } from './features/okno-submit/submission-page/submission-resolver';
import { Sidebar } from './shared/components/sidebar/sidebar';
import { NotificationsPage } from './features/okno-id/notifications-page/notifications-page';

export const routes: Routes = [
  {
    path: '',
    component: Sidebar,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'users/:id', redirectTo: 'oknoid/:id', pathMatch: 'full' },
      { path: 'submissions/:id', redirectTo: 'submit/:id', pathMatch: 'full' },
      { path: 'submissions', redirectTo: 'submit', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'notifications', component: NotificationsPage },
      { path: 'manifest-prelude', component: ManifestPrelude },
      { path: 'manifest', component: Manifest },
      { path: 'login', component: OknoIdLoginPage },
      { path: 'me', component: OknoIdMe },
      { path: 'requests', component: PanelOknoIdEditRequests},
      {
        path: 'oknoid/:id',
        component: OknoIdPage,
        resolve: { seo: OknoIdResolver }
      },
      {
        path: 'submit/form',
        component: Submit,
        resolve: {
          tags: tagsResolver
        },
      },
      {
        path: 'submit/:id',
        component: SubmissionPage,
        resolve: { seo: SubmissionResolver }
      },
      {
        path: 'submit/success/:id',
        component: SubmitSuccess,
      },
      {
        path: 'submit',
        component: Submissions,
      },
      {
        path: 'jams',
        component: GamejamsPage,
      },
      {
        path: 'panel',
        component: PanelRoot,
      },
      {
        path: 'panel/login',
        component: PanelLogin,
      },
      {
        path: 'panel/submit',
        component: PanelSubmit,
      },
      {
        path: 'panel/gamejams',
        component: GamejamsPanel,
      },
      {
        path: 'panel/community-content',
        component: CommunityContentEditor,
      },
      {
        path: 'panel/submit/tags',
        component: PanelSubmitTags,
      },
    ]
  }
];
