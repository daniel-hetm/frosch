import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatTabsModule],
  templateUrl: './app.html',
  styleUrl: './app.sass',
})
export class App {
  protected readonly links = ['home', 'pictures', 'favorite', 'sandfall'];
}
