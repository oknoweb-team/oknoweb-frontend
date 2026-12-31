import { DOCUMENT, Inject, inject, Injectable, signal } from "@angular/core";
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

@Injectable({ providedIn: 'root' })
export class PageService {
  private router: Router  = inject(Router);
  private seo: SeoService = inject(SeoService);

  private currentBackground = "";

  private _navigation = signal<[string, string][]>([]);
  public navigation = this._navigation.asReadonly()

  private _page = signal<Pages>(Pages.Home);
  public page = this._page.asReadonly();

  private readonly bgMain       = "bg.webp";
  private readonly bgSpider     = "spider.webp";
  private readonly bgSpiderBlue = "spider_blue.webp";
  private readonly bgMelted     = "bgmelted.webp";
  private readonly bgMeltedPink = "bgmeltedpink.webp";

  constructor(@Inject(DOCUMENT) private document: Document) { }

  setNavigation(navigation: [string, string][]) {
    this._navigation.set(navigation)
  }

  swtichToOknoId(id: number) {
    this.router.navigate([`/oknoid/${id}`]);
  }

  switchToHome() {
    this.router.navigate([`/home`]);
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

  setJamsPage() {
    this.setBackgroundSpiderBlue()
    this._page.set(Pages.Home)
    this.seo.set({ title: "OKNOWEB // JAMS", description: "- OKNO GAME JAMS PAGE -" })
  }

  setOknoIdMe() {
    this.setBackgroundSpiderBlue();
    this.seo.set({title: "OKNOWEB // ME", description: "- YOUR OKNO_ID -"});
    this._page.set(Pages.Me)
  }

  setNotifications() {
    this.setBackgroundSpiderBlue();
    this.seo.set({title: "OKNOWEB // NOTIFICATIONS", description: "- YOUR NOTIFICATIONS -"});
    this._page.set(Pages.Notifications)
  }

  setOknoIdPage(oknoId: OknoId) {
    this.setBackgroundSpiderBlue();

    const title = `OKNOWEB // OKNO_ID ${oknoId.username ?? oknoId.first_name}`;
    const avatar = `https://oknoweb.ru/api/v2/user/${oknoId.id}/avatar`;

    this.seo.set({
      title: title,
      description: oknoId.bio || "",
      image: avatar,
    })

    this._page.set(Pages.OknoId)
  }

  setSubmitPage(submitInfo: SubmitInfo) {
    this.setBackgroundMain();
    const title = `OKNOWEB // ${submitInfo.name}`;
    const avatar = `https://oknoweb.ru/api/submissions/${submitInfo.id}/cover_horizontal`;

    this.seo.set({title: title, description: submitInfo.additionalInfo, image: avatar});
    this._page.set(Pages.Submit)
  }

  setHome() {
    this.setBackgroundMain();
    this.seo.set({title: "OKNOWEB // HOME", description: "-OKNOWEB HOME PAGE-"});
    this._page.set(Pages.Home)
  }

  setPanel() {
    this.setBackgroundMain();
    this.seo.set({title:"OKNOWEB // PANEL", description:"secret page... nobody should know about it"})
    this._page.set(Pages.Panel)
  }

  setSubmit() {
    this.setBackgroundMelted();
    this.seo.set({title: "OKNOWEB // SUBMIT", description: "-SUBMISSIONS PAGE-"});
    this._page.set(Pages.Submit)
  }

  setSubmitForm() {
    this.router.navigate(['/submit/form']);
    this.seo.set({title: "OKNOWEB // SUBMIT FORM", description: "* OKNO SUBMIT FORM PAGE *"});
    this._page.set(Pages.SubmitForm)
  }

  setManifestPrelude() {
    this.setBackgroundSpider();
    this.seo.set({title: "OKNOWEB // МАНИФЕСТ // ПРЕЛЮДИЯ", description: "-ПРЕЛЮДИЯ К МАНИФЕСТУ OKNO-"});
    this._page.set(Pages.Manifest)
  }

  setManifest() {
    this.setBackgroundSpider();
    this.seo.set({title: "OKNOWEB // МАНИФЕСТ", description: "-МАНИФЕСТ OKNO-"});
    this._page.set(Pages.Manifest)
  }

  setMe() {
    this.setBackgroundSpiderBlue();
    this.seo.set({title: "OKNOWEB // ME", description: "-OKNOWEB OKNO ID ME PAGE-"})
    this._page.set(Pages.Me)
  }

  setLogin() {
    this.setBackgroundSpider();
    this.seo.set({title:"OKNOWEB // LOGIN", description: "LOG INTO YOUR OKNO_ID HERE"})
    this._page.set(Pages.Login)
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
