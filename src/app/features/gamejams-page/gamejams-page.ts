import { Component, inject, signal } from '@angular/core';
import { GameJamsService } from '../../core/services/gamejams-service';
import { GameJam } from '../../core/models/gamejams.model';
import { Block } from '../../shared/components/block/block';
import { Button } from '../../shared/components/button/button';
import { Sidebar } from '../../shared/components/sidebar/sidebar';
import { Subject } from "rxjs";
import { PageService } from '../../core/services/page-service';

@Component({
  selector: 'app-gamejams-page',
  imports: [Block, Button, Sidebar],
  templateUrl: './gamejams-page.html',
})
export class GamejamsPage {
  public isLoading: boolean = false;

  private _gamejams = signal<GameJam[]>([]);
  public readonly gamejams = this._gamejams.asReadonly();

  private readonly gamejamsService = inject(GameJamsService);
  private pageService = inject(PageService);

  ngOnInit() {
    this.pageService.setNavigation([])
    this.pageService.setJamsPage();

    this.isLoading = true;
    this.gamejamsService.getGameJams().subscribe(jams => {
      jams.reverse()
      this._gamejams.set(jams);

      let nav: [string, string][] = []
      for (const jam of jams) {
        nav.push([jam.title, jam.id])
      }
      this.pageService.setNavigation(nav);
      this.isLoading = false;
    })
  }
}
