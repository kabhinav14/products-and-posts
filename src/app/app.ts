import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Products } from './products/products';
import { Posts } from './posts/posts';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Products,Posts],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('APICalls');
}
