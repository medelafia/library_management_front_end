import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgIf } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms'
import { BookService } from '../services/book.service';
import { HttpClient } from '@angular/common/http';
import {InputTextModule} from  "primeng/inputtext"
import {IftaLabelModule} from  "primeng/iftalabel"
import {ToastModule} from "primeng/toast"
import {ButtonModule} from "primeng/button"
import { MessageService } from 'primeng/api';
import { Book } from '../models/book';

@Component({
  selector: 'app-edit-book',
  imports: [ButtonModule , ToastModule , IftaLabelModule , InputTextModule , ReactiveFormsModule , NgIf ],
  templateUrl: './edit-book.html',
  styleUrl: './edit-book.css' , 
  providers : [BookService , MessageService]
})
export class EditBook implements OnInit {
  route : ActivatedRoute = inject(ActivatedRoute) 
  bookForm = new FormGroup({
    isbn  : new FormControl({value : "" , disabled : true } , [Validators.maxLength(20) , Validators.minLength(5) , Validators.required] ) , 
    title : new FormControl("" , [Validators.maxLength(40) , Validators.minLength(5) , Validators.required]) , 
    publisher : new FormControl("" , [Validators.maxLength(50) , Validators.minLength(5) , Validators.required]) ,
    language : new FormControl("" , [Validators.maxLength(20) , Validators.minLength(5) , Validators.required]) , 
    author : new FormControl("" , [Validators.maxLength(20) , Validators.minLength(5) , Validators.required]) ,
    nbPages : new FormControl(0, [Validators.max(3000) , Validators.min(20) , Validators.required] ) 
  }) 
  bookService : BookService = inject(BookService) ; 
  messageService : MessageService = inject(MessageService)
  loading : boolean = false 


  getField(key : string) { 
    return this.bookForm.get(key)
  }


  onSubmit() : void { 
    console.log("sub")
    if(  this.getField('title')?.valid && 
        this.getField('publisher')?.valid &&
        this.getField('language')?.valid &&
        this.getField('author')?.valid &&
        this.getField('nbPages')?.valid 
      ) { 
          this.loading = true 
          this.bookService.editBook({
            ISBN : this.getField('isbn')?.value , 
            title : this.getField('title')?.value , 
            publisher : this.getField('publisher')?.value , 
            language : this.getField('language')?.value , 
            author : this.getField('author')?.value , 
            nbPages : Number.parseInt(this.getField('nbPages')?.value) , 
            coverUrl : "empty" 
          })
          .subscribe({
            next : response => { 
              if(response.status) {
                this.loading = false
                this.messageService.add({ 
                  summary : "the book edited successfuly" , 
                  severity : "success" 
                }) 
              }
            }, 
            error : err => { 
              this.loading = false
              this.messageService.add({ 
                  summary : "Warning" , 
                  severity : "warn" , 
                  text : "cannot edit the book"
                }) 
            }
          })

        }
  }

  
  ngOnInit(): void {
    this.bookService
    .getBookById(this.route.snapshot.params["isbn"])
    .subscribe({ 
      next : res => { 
        this.bookForm.get("isbn")?.setValue(res.ISBN)  
        this.bookForm.get("title")?.setValue(res.title) 
        this.bookForm.get("author")?.setValue(res.author) 
        this.bookForm.get("publisher")?.setValue(res.publisher) 
        this.bookForm.get("language")?.setValue(res.language) 
        this.bookForm.get("nbPages")?.setValue(res.nbPages) 
      }
    })
  }

}
