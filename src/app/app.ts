import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from './nav-bar/nav-bar';
import { Books } from './books/books';
import { BookService } from './services/book.service';
import { PrimeNG } from 'primeng/config';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , NavBar],
  templateUrl: './app.html',
  styleUrl: './app.css' , 
  providers : [BookService] ,
  standalone : true 
})
export class App {
  protected readonly title = signal('LibraryManagement');
  primeNg = inject(PrimeNG)
}
