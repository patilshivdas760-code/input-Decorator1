import { Component, Input, OnInit } from '@angular/core';
import { Imobile } from '../../models/mobile';

@Component({
  selector: 'app-mobile',
  templateUrl: './mobile.component.html',
  styleUrls: ['./mobile.component.scss']
})
export class MobileComponent implements OnInit {

  @Input() b! : Imobile

  constructor() { }

  ngOnInit(): void {
  }

  badgeClass(rating: number) {
    return {
      'bg-success text-white': rating >= 4,
      'bg-warning text-dark': rating >= 3 && rating < 4,
      'bg-danger text-white': rating < 3
    };
  }

}
