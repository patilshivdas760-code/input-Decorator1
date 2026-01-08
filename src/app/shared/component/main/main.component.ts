import { Component, OnInit } from '@angular/core';
import { cardArr } from '../../const/card';
import { ICard } from '../../models/card';
import { IMovie } from '../../models/movie';
import { movieArray } from '../../const/movie';
import { Imobile } from '../../models/mobile';
import { mobileArr } from '../../const/mobile';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class MainComponent implements OnInit {

  cardrr: ICard[] = cardArr;
  moviearr: IMovie[] = movieArray;
  mobilearr: Imobile[] = mobileArr;



  constructor() { }

  ngOnInit(): void {
  }

}
