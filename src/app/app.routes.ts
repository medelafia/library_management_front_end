import { Routes } from '@angular/router';
import { Books } from './books/books';
import { AddBook } from './add-book/add-book';
import { EditBook } from './edit-book/edit-book';

export const routes: Routes = [
    { path : "books" , component : Books } , 
    { path : "add-book" , component : AddBook} , 
    { path : "edit-book/:isbn" , component : EditBook}
];
