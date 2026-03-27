import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-databinding-ass',
  templateUrl: './databinding-ass.component.html',
  styleUrls: ['./databinding-ass.component.css']
})
export class DatabindingAssComponent implements OnInit {

  username = ""

  constructor() { }

  onClickClearUsername() {
    this.username = "";
  }

  ngOnInit(): void {
  }

}
