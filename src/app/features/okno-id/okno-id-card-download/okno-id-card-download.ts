import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-okno-id-card-download',
  imports: [],
  templateUrl: './okno-id-card-download.html',
  styleUrl: './okno-id-card-download.css',
})
export class OknoIdCardDownload {
  @Input() public id: number = 0;

  public link: string = "";
  public fileName: string = "";

  ngOnInit() {
    this.link = "api/v2/user/" + this.id + "/card"
    this.fileName= "OKNO_ID_CARD_#" + this.id
  }
}
