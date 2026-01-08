import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';


import {MatCardModule} from '@angular/material/card'
import {MatButtonModule} from '@angular/material/button'
import {MatIconModule} from '@angular/material/icon'




import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CardComponent } from './shared/component/card/card.component';
import { MovieComponent } from './shared/component/movie/movie.component';
import { MainComponent } from './shared/component/main/main.component';
import { MobileComponent } from './shared/component/mobile/mobile.component';


@NgModule({
  declarations: [
    AppComponent,
    CardComponent,
    MovieComponent,
    MainComponent,
    MobileComponent,
    
    
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
