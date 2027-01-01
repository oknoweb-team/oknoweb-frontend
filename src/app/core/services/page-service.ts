import { computed, DOCUMENT, Inject, inject, Injectable, signal } from "@angular/core";
import { Router } from "@angular/router";
import { SeoService } from "./seo-service";
import { OknoId } from "../models/oknoid.models";
import { SubmitInfo } from "../models/submit.model";

export enum Pages {
  Home = "home",
  SubmitForm = "submitForm",
  Submit = "submit",
  Manifest = "manifest",
  Jams = "jams",
  Panel = "panel",
  Me = "me",
  OknoId = "oknoId",
  Login = "login",
  Notifications = "Notifications"
}

export interface PageModel {
  title: string;
  description: string;
  image: string | null;
}

@Injectable({ providedIn: 'root' })
export class PageService {
  private router: Router  = inject(Router);
  private seo: SeoService = inject(SeoService);

  private _navigation = signal<[string, string][]>([]);
  public navigation = this._navigation.asReadonly()

  private _page = signal<Pages>(Pages.Home);
  public page = this._page.asReadonly();

  public readonly currentPageHistory = signal(0);
  public readonly pageHistory        = signal<string[]>([])

  private switching: boolean = false;

  public readonly canNext     = computed<boolean>(() => this.currentPageHistory() < this.pageHistory().length-1)
  public readonly canPrevious = computed<boolean>(() => this.currentPageHistory() > 0)

  private readonly bgMain       = "bg.webp";
  private readonly bgSpider     = "spider.webp";
  private readonly bgSpiderBlue = "spider_blue.webp";
  private readonly bgMelted     = "bgmelted.webp";
  private readonly bgMeltedPink = "bgmeltedpink.webp";

  constructor(@Inject(DOCUMENT) private document: Document) { }

  next() {
    if (this.canNext()) {
      this.switching = true;
      let page = this.currentPageHistory() + 1;
      this.currentPageHistory.set(page);
      this.router.navigate([this.pageHistory()[this.currentPageHistory()]])
    }
  }

  previous() {
    if (this.canPrevious()) {
      this.switching = true;
      this.currentPageHistory.set(this.currentPageHistory()-1);
      this.router.navigate([this.pageHistory()[this.currentPageHistory()]])
    }
  }

  setNavigation(navigation: [string, string][]) {
    this._navigation.set(navigation)
  }

  swtichToOknoId(id: number) {
    this.router.navigate([`/oknoid/${id}`]);
  }

  switchToHome() {
    this.router.navigate([`/home`]);
  }

  switchToLogin() {
    this.router.navigate([`/login`]);
  }

  switchToManifestPrelude() {
    this.router.navigate([`/manifest-prelude`]);
  }

  switchToManifest() {
    this.router.navigate([`/manifest`]);
  }

  switchToSubmit() {
    this.router.navigate([`/submit`]);
  }

  switchSubmitPage(id: number) {
    this.router.navigate([`/submit/${id}`]);
  }

  switchToSubmitForm() {
    this.router.navigate([`/submit/form`]);
  }

  switchToJams() {
    this.router.navigate([`/jams`]);
  }

  switchToMe() {
    this.router.navigate([`/me`]);
  }

  setPage(page: PageModel) {
    this.seo.set({ title: page.title, description: page.description, image: page.image!, url:this.router.url })

    if (!this.switching && this.pageHistory()[this.pageHistory().length-1] != this.router.url) {
      if (this.currentPageHistory() != this.pageHistory().length) {
        this.pageHistory.set(this.pageHistory().slice(0, this.currentPageHistory()+1))
      }

      this.pageHistory().push(this.router.url);
      this.currentPageHistory.set(this.pageHistory().length - 1);
    }

    if (this.switching) {
      this.switching = false;
    }
  }

  setJamsPage() {
    this.setBackgroundSpiderBlue()
    this.setPage({ title: "OKNOWEB // JAMS", description: "- OKNO GAME JAMS PAGE -", image: null})
  }

  setOknoIdMe() {
    this.setBackgroundSpiderBlue();
    this.setPage({ title: "OKNOWEB // ME", description: "- YOUR OKNO_ID -", image:"" });
  }

  setNotifications() {
    this.setBackgroundSpiderBlue();
    this.setPage({title: "OKNOWEB // NOTIFICATIONS", description: "- YOUR NOTIFICATIONS -", image:null});
    this._page.set(Pages.Notifications)
  }

  setOknoIdPage(oknoId: OknoId) {
    this.setBackgroundSpiderBlue();

    const title = `OKNOWEB // OKNO_ID ${oknoId.username ?? oknoId.first_name}`;
    const avatar = `https://oknoweb.ru/api/v2/user/${oknoId.id}/avatar`;

    this.setPage({ title: title, description: oknoId.bio || "", image:avatar });
  }

  setSubmitPage(submitInfo: SubmitInfo) {
    this.setBackgroundMain();
    const title = `OKNOWEB // ${submitInfo.name}`;
    const avatar = `https://oknoweb.ru/api/submissions/${submitInfo.id}/cover_horizontal`;

    this.setPage({ title: title, description: submitInfo.additionalInfo, image:avatar });
  }

  setHome() {
    this.setBackgroundMain();
    this.setPage({ title: "OKNOWEB // HOME", description: "-OKNOWEB HOME PAGE-", image:""});
  }

  setPanel() {
    this.setBackgroundMain();
    this.setPage({ title: "OKNOWEB // PANEL", description: "secret page... nobody should know about it", image:""});
  }

  setSubmit() {
    this.setBackgroundMelted();
    this.setPage({ title: "OKNOWEB // SUBMIT", description: "-SUBMISSIONS PAGE-", image:""});
  }

  setSubmitForm() {
    this.setBackgroundMain()
    this.setPage({ title: "OKNOWEB // SUBMIT FORM", description: "* OKNO SUBMIT FORM PAGE *", image:""});
  }

  setManifestPrelude() {
    this.setBackgroundSpider();
    this.setPage({ title: "OKNOWEB // МАНИФЕСТ // ПРЕЛЮДИЯ", description: "-ПРЕЛЮДИЯ К МАНИФЕСТУ OKNO-", image:""});
  }

  setManifest() {
    this.setBackgroundSpider();
    this.setPage({ title: "OKNOWEB // МАНИФЕСТ ", description: "-МАНИФЕСТ OKNO-", image:""});
  }

  setMe() {
    this.setBackgroundSpiderBlue();
    this.seo.set({title: "OKNOWEB // ME", description: "-OKNOWEB OKNO ID ME PAGE-"})
    this._page.set(Pages.Me)
  }

  setLogin() {
    this.setBackgroundSpider();
    this.setPage({ title: "OKNOWEB // LOGIN", description: "-ВЫ ВХОДИТЕ В СВОЙ OKNO_ID ТУТ ЗДЕСЬ-", image:""});
  }

  setBackgroundMain() {
    this.setBackground(this.bgMain);
  }

  setBackgroundSpiderBlue() {
    this.setBackground(this.bgSpiderBlue);
  }

  setBackgroundSpider() {
    this.setBackground(this.bgSpider);
  }

  setBackgroundMelted() {
    this.setBackground(this.bgMelted);
  }

  setBackground(bg: string) {
    const body = this.document.body;
    body.classList.add('min-h-screen');
    body.style.backgroundImage = `url('/${bg}')`;
    body.style.backgroundRepeat = 'repeat';
  }
}
