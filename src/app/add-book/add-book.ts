import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms'
import { BookService } from '../services/book.service';
import { HttpClient } from '@angular/common/http';
import {InputTextModule} from  "primeng/inputtext"
import {IftaLabelModule} from  "primeng/iftalabel"
import {ToastModule} from "primeng/toast"
import {ButtonModule} from "primeng/button"
import { MessageService } from 'primeng/api';
import { FileUploadEvent, FileUploadModule} from 'primeng/fileupload';
import { Router } from '@angular/router';
import {MessageModule} from "primeng/message"


interface UploadEvent { 
  originalEvent : Event ;
  files : File[] ;
}
@Component({
  selector: 'app-add-book',
  imports: [  ReactiveFormsModule , NgIf , InputTextModule ,IftaLabelModule , 
              ToastModule , ButtonModule , FileUploadModule , MessageModule],
  templateUrl: './add-book.html',
  styleUrl: './add-book.css', 
  providers : [BookService , HttpClient , MessageService]
})
export class AddBook {
  bookForm = new FormGroup({
    isbn  : new FormControl("" , [Validators.maxLength(20) , Validators.minLength(5) , Validators.required]) , 
    title : new FormControl("" , [Validators.maxLength(40) , Validators.minLength(5) , Validators.required]) , 
    publisher : new FormControl("" , [Validators.maxLength(50) , Validators.minLength(5) , Validators.required]) ,
    language : new FormControl("" , [Validators.maxLength(20) , Validators.minLength(5) , Validators.required]) , 
    author : new FormControl("" , [Validators.maxLength(20) , Validators.minLength(5) , Validators.required]) ,
    nbPages : new FormControl(0, [Validators.max(3000) , Validators.min(20) , Validators.required] ) 
  }) 
  bookService : BookService = inject(BookService) ; 
  messageService : MessageService = inject(MessageService)
  loading : boolean = false 
  uploadCover : boolean = false 
  created : boolean = false 
  router : Router = inject(Router)

  getField(key : string) { 
    return this.bookForm.get(key)
  }


  onUpload(event : FileUploadEvent) { 
    if(event.files[0] != null ) { 
      let formData = new FormData() ;

      formData.append("cover" , event.files[0]) 
      
      this.bookService.uploadCover(this.getField("isbn")?.value , formData).subscribe({ 
        next : res => { 
          if(res.status) { 
            this.uploadCover = false 
            this.created = true 
          }
        } , 
        error : err => { 
          console.log(err)
        }
      })
    }
  }
  navigateToHome() { 
    this.router.navigate(['/books'])
  }
  onSubmit() : void { 

    if( this.getField('isbn')?.valid && 
        this.getField('title')?.valid && 
        this.getField('publisher')?.valid &&
        this.getField('language')?.valid &&
        this.getField('author')?.valid &&
        this.getField('nbPages')?.valid 
      ) { 
          this.loading = true 
          this.bookService.addBook({
            ISBN : this.getField('isbn')?.value , 
            title : this.getField('title')?.value , 
            publisher : this.getField('publisher')?.value , 
            language : this.getField('language')?.value , 
            author : this.getField('author')?.value , 
            nbPages : Number.parseInt(this.getField('nbPages')?.value) , 
            coverUrl : "not found"
          })
          .subscribe({
            next : response => { 
              console.log(response.ok)
              if(response.status) {
                this.loading = false
                this.messageService.add({ 
                  summary : "Success" , 
                  severity : "success" , 
                  text : "the book add successfuly"
                }) 
                this.uploadCover = true 
              }
            }, 
            error : err => { 
              this.messageService.add({ 
                  summary : `Error : ${err}` , 
                  severity : "warn" , 
                  text : "cannot add the book"
                }) 
            }
          })

        }
  }
}
