import { Component, Input, OnInit } from '@angular/core';
import { ICard } from '../../models/card';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }


  @Input() c!: ICard;

}
