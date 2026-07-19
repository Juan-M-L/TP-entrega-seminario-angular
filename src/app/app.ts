import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LuxHeader } from './lux-header/lux-header';
import { LuxFooter } from './lux-footer/lux-footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LuxHeader, LuxFooter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lux_watches');
}
