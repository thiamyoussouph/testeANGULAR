import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { ArticleComponent } from "./article/article.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule, ArticleComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'SENJUS';

   name:string = 'Moussa';
  compteur:number = 0;
 compter() {
    this.compteur++;
  }
  decompter() {
   if (this.compteur > 0) {
      this.compteur--;
    }
  }
}
