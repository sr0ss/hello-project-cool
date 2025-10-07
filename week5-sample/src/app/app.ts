import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  // Template that leads to app.html. It will be edited accordingly.
  templateUrl: './app.html',
  // To the style sheet.
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('week5-sample');
}
