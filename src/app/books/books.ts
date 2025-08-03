import { NgFor, NgIf } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { BookService } from '../services/book.service';
import { Book } from '../models/book';
import { RouterLink } from '@angular/router';
import  {ButtonModule} from "primeng/button"
import  {ButtonGroupModule} from "primeng/buttongroup"
import { DrawerModule } from 'primeng/drawer';
import { SliderModule } from 'primeng/slider';
import { SelectModule} from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { ToastModule} from 'primeng/toast';
import { MessageService } from 'primeng/api';



interface language{ 
  code : string ,  
  name  :string
}
@Component({
  selector: 'app-books',
  imports: [ 
    NgFor , NgIf , RouterLink  , ButtonModule ,ButtonGroupModule , 
    DrawerModule ,SliderModule  ,FormsModule  , SelectModule , ToastModule
  ],
  templateUrl: './books.html',
  styleUrl: './books.css' , 
  providers : [ BookService , MessageService ]
})
export class Books implements OnInit{
  

  visible : boolean = false
  books : Book[] = []; 
  isLoading = signal<boolean>(true)
  bookService : BookService = inject(BookService)  ; 
  isFailed = signal<boolean>(false) ;
  filtredBooks :Book[] = this.books ; 
  rangeValues : number[] = [1 , 4000]
  languages : language[]=  [{name : "frensh" , code : "fr" }, { name : "english", code : "en" }  , { name : "arabic" , code : "ar"}]
  selectedLanguages :language = {name : "undefined",   code :"undefined"}
  messageService : MessageService = inject(MessageService)

  onDeleteClick(id : any) { 
    this.bookService.deleteBookById(id).subscribe( { 
      next : data => { 
        if(data.status == 200 ) { 
          this.books = this.books.filter(val => val.ISBN != id )
          this.filtredBooks = this.books
          this.messageService.add({ 
            summary : "The book is deleted Successfuly " , 
            severity : "success" 
          }) 
        }
      } , 
      error : err => { 
        this.messageService.add({ 
          summary : "Cannot delete the book" , 
          severity : "warn" 
        }) 
      }
    })
  }

  applyFilter() { 
    this.filtredBooks = this.books.filter(val => val.nbPages > this.rangeValues[0] 
                                          && val.nbPages <  this.rangeValues[1] 
                                          && this.selectedLanguages.name == val.language)
  }
  resetFilter() { 
    this.filtredBooks = this.books
  }
  ngOnInit() { 
    this.bookService.getAllBooks().subscribe(
      {
        next : (data) => { 
          this.isLoading.set(false)
          this.books = data
          this.filtredBooks = data 
        } , 
        error : (err) => { 
          this.isLoading.set(false)
          this.isFailed.set(true)
        }
      }
    )
  }

  
}
